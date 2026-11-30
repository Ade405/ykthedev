// =============================================================================
// Supabase Edge Function: send-enquiry
// File: supabase/functions/send-enquiry/index.ts
//
// Purpose:
//   - Receives project enquiries from Adebowale Adeyinka's portfolio contact form.
//   - Strictly DOES NOT store or persist submissions in PostgreSQL (email-only policy).
//   - Performs strict server-side input validation, sanitization, honeypot verification,
//     minimum human-fill timing check, and per-IP rate limiting.
//   - Delivers formatted HTML + plain-text notification directly to
//     adeyinkaadebowale19@gmail.com using Resend (or SMTP relay) with credentials
//     stored exclusively in Supabase Secrets (never exposed to the client).
// =============================================================================

import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

const ALLOWED_ORIGIN = Deno.env.get("ALLOWED_ORIGIN") || "*";
const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const RECIPIENT_EMAIL = Deno.env.get("ENQUIRY_RECIPIENT_EMAIL") || "adeyinkaadebowale19@gmail.com";
const SENDER_EMAIL = Deno.env.get("ENQUIRY_SENDER_EMAIL") || "Portfolio Enquiries <onboarding@resend.dev>";

// Lightweight in-memory sliding-window rate limiter per Edge isolate (max 4 requests / 15 mins / IP)
const rateLimitMap = new Map<string, number[]>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 4;

const corsHeaders = {
  "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

interface EnquiryPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  companyName?: string;
  projectType?: string;
  projectDescription?: string;
  estimatedBudget?: string;
  projectDeadline?: string;
  websiteHoneypot?: string; // Must remain empty
  formRenderedAt?: number;  // Anti-bot minimum fill duration check
}

function escapeHtml(unsafe: string): string {
  return unsafe
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ ok: false, error: "Method not allowed." }),
      { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  try {
    const clientIp =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("cf-connecting-ip") ||
      "unknown";

    if (isRateLimited(clientIp)) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: "Too many enquiries sent recently. Please wait a few minutes or message via WhatsApp.",
        }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const body = (await req.json()) as EnquiryPayload;

    // 1. Spam Honeypot Check (silently succeed so bots don't retry)
    if (body.websiteHoneypot && body.websiteHoneypot.trim().length > 0) {
      return new Response(
        JSON.stringify({ ok: true, message: "Enquiry received." }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // 2. Minimum human interaction time check (at least 2.5 seconds on form)
    if (body.formRenderedAt && Date.now() - Number(body.formRenderedAt) < 2500) {
      return new Response(
        JSON.stringify({ ok: false, error: "Submission was too fast. Please review your details and try again." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // 3. Server-Side Validation
    const fullName = (body.fullName || "").trim();
    const email = (body.email || "").trim().toLowerCase();
    const phone = (body.phone || "").trim();
    const companyName = (body.companyName || "").trim();
    const projectType = (body.projectType || "").trim();
    const projectDescription = (body.projectDescription || "").trim();
    const estimatedBudget = (body.estimatedBudget || "").trim();
    const projectDeadline = (body.projectDeadline || "").trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (fullName.length < 2 || fullName.length > 120) {
      return new Response(
        JSON.stringify({ ok: false, error: "Please enter your full name (2–120 characters)." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (!emailRegex.test(email) || email.length > 160) {
      return new Response(
        JSON.stringify({ ok: false, error: "Please provide a valid email address." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (phone.length < 6 || phone.length > 35) {
      return new Response(
        JSON.stringify({ ok: false, error: "Please provide a valid phone or WhatsApp number." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (!projectType || projectType.length > 120) {
      return new Response(
        JSON.stringify({ ok: false, error: "Please select a project type." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (projectDescription.length < 20 || projectDescription.length > 4000) {
      return new Response(
        JSON.stringify({ ok: false, error: "Please describe your project in at least 20 characters." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (!projectDeadline || projectDeadline.length > 120) {
      return new Response(
        JSON.stringify({ ok: false, error: "Please specify your target project deadline or timeline." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!RESEND_API_KEY) {
      return new Response(
        JSON.stringify({
          ok: false,
          code: "EMAIL_PROVIDER_NOT_CONFIGURED",
          error: "Email delivery secret (RESEND_API_KEY) has not yet been set on Supabase Edge Functions.",
        }),
        { status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // 4. Send Transactional Email via Resend (NO database persistence)
    const htmlContent = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 620px; margin: 0 auto; background: #FAF8F5; padding: 32px; border: 1px solid #E6E1D8; border-radius: 12px; color: #161618;">
        <p style="font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #1E3BB8; margin: 0 0 8px;">New Portfolio Project Enquiry</p>
        <h2 style="font-family: Georgia, serif; font-size: 24px; font-weight: 500; margin: 0 0 24px;">${escapeHtml(projectType)} — ${escapeHtml(fullName)}</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #6B6860; width: 165px;">Full Name</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6B6860;">Email Address</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #1E3BB8;">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #6B6860;">Phone / WhatsApp</td><td style="padding: 8px 0;">${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6B6860;">Company / Business</td><td style="padding: 8px 0;">${escapeHtml(companyName || "Not specified")}</td></tr>
          <tr><td style="padding: 8px 0; color: #6B6860;">Project Type</td><td style="padding: 8px 0;">${escapeHtml(projectType)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6B6860;">Estimated Budget</td><td style="padding: 8px 0;">${escapeHtml(estimatedBudget || "Open / Custom quotation requested")}</td></tr>
          <tr><td style="padding: 8px 0; color: #6B6860;">Target Deadline</td><td style="padding: 8px 0;">${escapeHtml(projectDeadline)}</td></tr>
        </table>
        <div style="background: #FFFFFF; border: 1px solid #E6E1D8; border-radius: 8px; padding: 18px;">
          <p style="font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #6B6860; margin: 0 0 8px;">Project Description</p>
          <p style="font-size: 14px; line-height: 1.65; white-space: pre-wrap; margin: 0;">${escapeHtml(projectDescription)}</p>
        </div>
        <p style="font-size: 12px; color: #8A867E; margin-top: 20px;">Sent directly from Adebowale Adeyinka's Portfolio Website. Per privacy settings, this enquiry was delivered via email only and was not stored in the database.</p>
      </div>
    `;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: SENDER_EMAIL,
        to: [RECIPIENT_EMAIL],
        reply_to: email,
        subject: `[Portfolio Enquiry] ${projectType} — ${fullName}`,
        html: htmlContent,
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      console.error("Resend API error:", errText);
      return new Response(
        JSON.stringify({
          ok: false,
          error: "Email service encountered an issue delivering your message. Please reach out directly via email or WhatsApp.",
        }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({
        ok: true,
        message: "Thank you! Your project enquiry has been sent directly to Adebowale Adeyinka.",
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("send-enquiry unexpected error:", err);
    return new Response(
      JSON.stringify({
        ok: false,
        error: "Unable to process your request right now. Please try again or contact via email/WhatsApp.",
      }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
