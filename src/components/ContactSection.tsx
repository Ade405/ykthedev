import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { usePortfolio } from '../context/PortfolioContext';
import { getSupabaseFunctionUrl } from '../lib/supabase';
import { HangingIdBadge } from './HangingIdBadge';
import { Reveal } from './Reveal';

interface EnquiryFormState {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  projectType: string;
  projectDescription: string;
  estimatedBudget: string;
  projectDeadline: string;
  websiteHoneypot: string; // Anti-bot hidden trap
  humanChallengeAnswer: string;
}

const INITIAL_FORM: EnquiryFormState = {
  fullName: '',
  email: '',
  phone: '',
  companyName: '',
  projectType: 'Web Application Development',
  projectDescription: '',
  estimatedBudget: '',
  projectDeadline: '',
  websiteHoneypot: '',
  humanChallengeAnswer: '',
};

export const ContactSection: React.FC = () => {
  const { profile, services } = usePortfolio();
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'idle' | 'success' | 'provider_setup_notice' | 'error';
    message: string;
    mailtoUrl?: string;
    whatsappUrl?: string;
  }>({ type: 'idle', message: '' });

  const formRenderedAtRef = useRef<number>(Date.now());

  // Simple deterministic human math verification for spam protection
  const challenge = useMemo(() => {
    const a = 4;
    const b = 3;
    return { question: `${a} + ${b}`, expected: String(a + b) };
  }, []);

  const projectTypes = useMemo(() => {
    const serviceTitles = services.filter((s) => s.is_active).map((s) => s.title);
    return Array.from(
      new Set([
        ...serviceTitles,
        'Remote Software Engineering Opportunity',
        'International Partnership / Collaboration',
        'Other Custom Software Enquiry',
      ])
    );
  }, [services]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const buildDirectFallbackLinks = () => {
    const subject = `[Portfolio Project Enquiry] ${form.projectType} — ${form.fullName}`;
    const bodyLines = [
      `Hello Adebowale,`,
      ``,
      `I would like to discuss a project with you:`,
      `• Full Name: ${form.fullName}`,
      `• Email: ${form.email}`,
      `• Phone / WhatsApp: ${form.phone}`,
      `• Company / Business: ${form.companyName || 'Not specified'}`,
      `• Project Type: ${form.projectType}`,
      `• Estimated Budget: ${form.estimatedBudget || 'Custom quotation requested'}`,
      `• Target Deadline: ${form.projectDeadline}`,
      ``,
      `Project Description:`,
      form.projectDescription,
    ].join('\n');

    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines)}`;

    const whatsappUrl = `https://wa.me/${profile.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
      bodyLines
    )}`;

    return { mailtoUrl, whatsappUrl };
  };

  const validateClientSide = (): string | null => {
    if (form.fullName.trim().length < 2) return 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (form.phone.trim().length < 6) {
      return 'Please enter a valid phone or WhatsApp number.';
    }
    if (!form.projectType.trim()) {
      return 'Please select a project type.';
    }
    if (form.projectDescription.trim().length < 20) {
      return 'Please share at least 20 characters describing your project needs.';
    }
    if (!form.projectDeadline.trim()) {
      return 'Please enter your target project deadline or timeframe.';
    }
    if (form.humanChallengeAnswer.trim() !== challenge.expected) {
      return `Spam protection check: please enter ${challenge.expected} for ${challenge.question}.`;
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'idle', message: '' });

    const validationError = validateClientSide();
    if (validationError) {
      setStatus({ type: 'error', message: validationError });
      return;
    }

    // Silent trap if bot filled hidden honeypot
    if (form.websiteHoneypot.trim().length > 0) {
      setStatus({
        type: 'success',
        message: 'Thank you! Your enquiry has been processed.',
      });
      setForm(INITIAL_FORM);
      return;
    }

    setSubmitting(true);
    const fnUrl = getSupabaseFunctionUrl('send-enquiry');
    const anonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || '';

    try {
      if (!fnUrl) {
        const links = buildDirectFallbackLinks();
        setStatus({
          type: 'provider_setup_notice',
          message:
            'Your enquiry details are validated and ready! Deploy the send-enquiry Supabase Edge Function for automatic background delivery, or click below to send directly right now via your email client or WhatsApp.',
          ...links,
        });
        setSubmitting(false);
        return;
      }

      const response = await fetch(fnUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
        },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          companyName: form.companyName.trim(),
          projectType: form.projectType.trim(),
          projectDescription: form.projectDescription.trim(),
          estimatedBudget: form.estimatedBudget.trim(),
          projectDeadline: form.projectDeadline.trim(),
          websiteHoneypot: form.websiteHoneypot,
          formRenderedAt: formRenderedAtRef.current,
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
        message?: string;
        error?: string;
      } | null;

      if (response.ok && result?.ok) {
        setStatus({
          type: 'success',
          message:
            result.message ||
            'Thank you! Your project enquiry has been delivered directly to Adebowale Adeyinka via email.',
        });
        setForm(INITIAL_FORM);
        formRenderedAtRef.current = Date.now();
      } else if (response.status === 404 || response.status === 503 || result?.code === 'EMAIL_PROVIDER_NOT_CONFIGURED') {
        const links = buildDirectFallbackLinks();
        setStatus({
          type: 'provider_setup_notice',
          message:
            'Your enquiry has been validated (and per privacy rules, was not saved in any database). While the Resend email key on the Supabase Edge Function is pending activation, tap below to dispatch your formatted brief directly to Adebowale via Email or WhatsApp.',
          ...links,
        });
      } else {
        const links = buildDirectFallbackLinks();
        setStatus({
          type: 'error',
          message:
            result?.error ||
            'Could not reach the email relay right now. You can send your filled enquiry directly below.',
          ...links,
        });
      }
    } catch {
      const links = buildDirectFallbackLinks();
      setStatus({
        type: 'provider_setup_notice',
        message:
          'Your project brief is ready! Send it directly to Adebowale via Email or WhatsApp with one click below (Edge Function email relay deploys via `supabase functions deploy send-enquiry`).',
        ...links,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirect = `https://wa.me/${profile.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    "Hello Adebowale, I'd like to discuss a software project with you."
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-24 sm:py-32 lg:py-20 border-t border-[#E5DFD3] bg-[#F7F4EE] overflow-hidden"
    >
      {/* Subtle botanical shadow SVG in upper right matching reference video Frame 540 */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute top-4 right-0 w-72 sm:w-96 text-[#171719]/[0.035]"
        fill="currentColor"
      >
        <path d="M360,20 C280,60 220,120 180,210 C240,180 310,140 380,80 Z" />
        <path d="M390,95 C300,145 245,205 210,295 C275,260 335,215 395,150 Z" />
        <path d="M330,0 C250,40 190,95 140,170 C205,140 265,95 330,30 Z" />
      </svg>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Reference-matched Centered Closing Composition */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#7A756C]">
              Project Enquiries &amp; Collaborations
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-editorial text-4xl sm:text-6xl leading-[1.08] tracking-[-0.02em] text-[#171719]"
            >
              Have a project in mind? Let&apos;s build something{' '}
              <span className="italic text-[#1E3BB8]">exceptional</span> together.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#55524C] max-w-xl mx-auto">
              Available for custom web applications, business platforms, remote software engineering
              opportunities, and international collaborations.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT 5 COLS: HANGING CONTACT ID PASS + DIRECT CHANNELS (MATCHES REFERENCE VIDEO END) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
            <Reveal delay={0.08} className="w-full flex flex-col items-center">
              <HangingIdBadge
                profile={profile}
                variant="contact"
                showLanyard
                interactiveTilt
              />

              {/* Direct Quick-Action Buttons */}
              <div className="mt-8 w-full max-w-[340px] space-y-2.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="w-full flex items-center justify-between rounded-xl border border-[#DFD9CC] bg-[#FCFBF8] px-4 py-3 text-xs font-medium text-[#171719] hover:border-[#1E3BB8] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#1E3BB8]" />
                    <span>{profile.email}</span>
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase text-[#868279]">Email</span>
                </a>

                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between rounded-xl border border-[#DFD9CC] bg-[#FCFBF8] px-4 py-3 text-xs font-medium text-[#171719] hover:border-emerald-700 transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageCircle className="w-4 h-4 text-emerald-700" />
                    <span>{profile.whatsapp}</span>
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase text-emerald-800">WhatsApp</span>
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between rounded-xl border border-[#DFD9CC] bg-[#FCFBF8] px-4 py-3 text-xs font-medium text-[#171719] hover:border-[#171719] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <GitHubIcon className="w-4 h-4 text-[#171719]" />
                    <span>github.com/yk-ade</span>
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase text-[#868279]">GitHub</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* RIGHT 7 COLS: PROJECT ENQUIRY FORM (EMAIL-ONLY, ZERO DB PERSISTENCE) */}
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-[26px] border border-[#E4DFD3] bg-[#FCFBF8] p-6 sm:p-9 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#ECE7DC]">
                  <div>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-[#171719]">
                      Project Enquiry Brief
                    </h3>
                    <p className="text-xs text-[#6E6A61] mt-0.5">
                      Custom quotation — delivered straight to my professional inbox.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EEE5] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#55524C]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1E3BB8]" />
                    Email-Only Privacy
                  </span>
                </div>

                {/* Hidden Honeypot Trap */}
                <div aria-hidden="true" className="hidden">
                  <label htmlFor="websiteHoneypot">Leave this field blank</label>
                  <input
                    id="websiteHoneypot"
                    name="websiteHoneypot"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.websiteHoneypot}
                    onChange={handleChange}
                  />
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4.5">
                  <div>
                    <label
                      htmlFor="enquiry-full-name"
                      className="block font-mono-tech text-[10.5px] uppercase tracking-[0.15em] text-[#4D4A43] mb-1.5"
                    >
                      Full Name <span className="text-[#1E3BB8]">*</span>
                    </label>
                    <input
                      id="enquiry-full-name"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#171719] placeholder:text-[#9A958B] focus:border-[#1E3BB8] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block font-mono-tech text-[10.5px] uppercase tracking-[0.15em] text-[#4D4A43] mb-1.5"
                    >
                      Email Address <span className="text-[#1E3BB8]">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#171719] placeholder:text-[#9A958B] focus:border-[#1E3BB8] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block font-mono-tech text-[10.5px] uppercase tracking-[0.15em] text-[#4D4A43] mb-1.5"
                    >
                      Phone / WhatsApp Number <span className="text-[#1E3BB8]">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+234 ... or international code"
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#171719] placeholder:text-[#9A958B] focus:border-[#1E3BB8] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-company"
                      className="block font-mono-tech text-[10.5px] uppercase tracking-[0.15em] text-[#4D4A43] mb-1.5"
                    >
                      Company or Business Name
                    </label>
                    <input
                      id="enquiry-company"
                      name="companyName"
                      type="text"
                      value={form.companyName}
                      onChange={handleChange}
                      placeholder="Organization or personal brand"
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#171719] placeholder:text-[#9A958B] focus:border-[#1E3BB8] focus:bg-white transition-colors"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="enquiry-project-type"
                      className="block font-mono-tech text-[10.5px] uppercase tracking-[0.15em] text-[#4D4A43] mb-1.5"
                    >
                      Project Type <span className="text-[#1E3BB8]">*</span>
                    </label>
                    <select
                      id="enquiry-project-type"
                      name="projectType"
                      required
                      value={form.projectType}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#171719] focus:border-[#1E3BB8] focus:bg-white transition-colors"
                    >
                      {projectTypes.map((pt) => (
                        <option key={pt} value={pt}>
                          {pt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-budget"
                      className="block font-mono-tech text-[10.5px] uppercase tracking-[0.15em] text-[#4D4A43] mb-1.5"
                    >
                      Estimated Budget <span className="text-[#868279]">(Optional)</span>
                    </label>
                    <input
                      id="enquiry-budget"
                      name="estimatedBudget"
                      type="text"
                      value={form.estimatedBudget}
                      onChange={handleChange}
                      placeholder="e.g. Custom quote / NGN or USD range"
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#171719] placeholder:text-[#9A958B] focus:border-[#1E3BB8] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-deadline"
                      className="block font-mono-tech text-[10.5px] uppercase tracking-[0.15em] text-[#4D4A43] mb-1.5"
                    >
                      Target Project Deadline <span className="text-[#1E3BB8]">*</span>
                    </label>
                    <input
                      id="enquiry-deadline"
                      name="projectDeadline"
                      type="text"
                      required
                      value={form.projectDeadline}
                      onChange={handleChange}
                      placeholder="e.g. 4 weeks, January 2027, Flexible"
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#171719] placeholder:text-[#9A958B] focus:border-[#1E3BB8] focus:bg-white transition-colors"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="enquiry-description"
                      className="block font-mono-tech text-[10.5px] uppercase tracking-[0.15em] text-[#4D4A43] mb-1.5"
                    >
                      Project Description &amp; Key Goals <span className="text-[#1E3BB8]">*</span>
                    </label>
                    <textarea
                      id="enquiry-description"
                      name="projectDescription"
                      rows={4}
                      required
                      value={form.projectDescription}
                      onChange={handleChange}
                      placeholder="Tell me about the problem you want to solve, core features needed, and any existing assets..."
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#171719] placeholder:text-[#9A958B] focus:border-[#1E3BB8] focus:bg-white transition-colors"
                    />
                  </div>

                  {/* Anti-Spam Verification */}
                  <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#E6E0D4] bg-[#F7F4EE] p-3.5">
                    <label
                      htmlFor="enquiry-human-check"
                      className="text-xs text-[#4D4A43] font-medium"
                    >
                      Quick spam check: What is <strong className="text-[#171719]">{challenge.question}</strong>?{' '}
                      <span className="text-[#1E3BB8]">*</span>
                    </label>
                    <input
                      id="enquiry-human-check"
                      name="humanChallengeAnswer"
                      type="text"
                      inputMode="numeric"
                      required
                      value={form.humanChallengeAnswer}
                      onChange={handleChange}
                      placeholder="Answer"
                      className="w-28 rounded-lg border border-[#D8D1C2] bg-white px-3 py-1.5 text-sm text-[#171719] focus:border-[#1E3BB8]"
                    />
                  </div>
                </div>

                {/* Status Feedback */}
                {status.type !== 'idle' && (
                  <div
                    role="status"
                    className={`mt-5 rounded-xl border p-4 text-xs sm:text-sm ${
                      status.type === 'success'
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                        : status.type === 'provider_setup_notice'
                        ? 'border-blue-300 bg-blue-50/90 text-blue-950'
                        : 'border-amber-300 bg-amber-50 text-amber-950'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {status.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-[#1E3BB8] shrink-0 mt-0.5" />
                      )}
                      <div className="space-y-3">
                        <p className="leading-relaxed">{status.message}</p>
                        {(status.mailtoUrl || status.whatsappUrl) && (
                          <div className="flex flex-wrap gap-2.5">
                            {status.mailtoUrl && (
                              <a
                                href={status.mailtoUrl}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#1E3BB8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#152B8C]"
                              >
                                <Mail className="w-3.5 h-3.5" />
                                <span>Send via Email App</span>
                              </a>
                            )}
                            {status.whatsappUrl && (
                              <a
                                href={status.whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>Send Brief via WhatsApp</span>
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[11.5px] text-[#7A756C]">
                    Enquiries are sent exclusively via email and are never stored in the portfolio database.
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1E3BB8] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm hover:bg-[#152B8C] disabled:opacity-60 transition-all cursor-pointer shrink-0"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Project Enquiry</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
