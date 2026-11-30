import { supabase } from './supabase';
import type { AnalyticsEventRecord } from '../types/portfolio';

const SESSION_KEY = 'aa_portfolio_visitor_session';
const LOCAL_ANALYTICS_KEY = 'aa_portfolio_local_analytics_v1';

function getOrCreateVisitorSessionHash(): string {
  try {
    const existing = sessionStorage.getItem(SESSION_KEY);
    if (existing && existing.length >= 12) return existing;
    const generated = `vs_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
    sessionStorage.setItem(SESSION_KEY, generated);
    return generated;
  } catch {
    return `vs_anon_${Math.random().toString(36).slice(2, 12)}`;
  }
}

function detectDeviceCategory(): 'desktop' | 'tablet' | 'mobile' {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth;
  if (w < 768) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
}

function extractReferrerHost(): string | null {
  try {
    if (!document.referrer) return null;
    const url = new URL(document.referrer);
    if (url.hostname === window.location.hostname) return null;
    return url.hostname.slice(0, 150);
  } catch {
    return null;
  }
}

function recordLocalFallbackEvent(record: AnalyticsEventRecord): void {
  try {
    const raw = localStorage.getItem(LOCAL_ANALYTICS_KEY);
    const list: AnalyticsEventRecord[] = raw ? (JSON.parse(raw) as AnalyticsEventRecord[]) : [];
    list.unshift(record);
    localStorage.setItem(LOCAL_ANALYTICS_KEY, JSON.stringify(list.slice(0, 500)));
  } catch {
    // Ignore storage quota errors
  }
}

export function getLocalAnalyticsEvents(): AnalyticsEventRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_ANALYTICS_KEY);
    return raw ? (JSON.parse(raw) as AnalyticsEventRecord[]) : [];
  } catch {
    return [];
  }
}

const trackedInMemory = new Set<string>();

export async function trackPageView(pagePath: string, sectionId: string | null = null): Promise<void> {
  // Respect Do Not Track browser header
  if (typeof navigator !== 'undefined' && navigator.doNotTrack === '1') {
    return;
  }

  const dedupeKey = `${pagePath}::${sectionId || ''}`;
  if (trackedInMemory.has(dedupeKey)) return;
  trackedInMemory.add(dedupeKey);

  const payload = {
    page_path: pagePath.slice(0, 190),
    section_id: sectionId ? sectionId.slice(0, 75) : null,
    visitor_session_hash: getOrCreateVisitorSessionHash(),
    referrer_host: extractReferrerHost(),
    device_category: detectDeviceCategory(),
  };

  recordLocalFallbackEvent({
    id: `local_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    ...payload,
    created_at: new Date().toISOString(),
  });

  if (!supabase) return;

  try {
    await supabase.from('analytics_events').insert(payload);
  } catch {
    // Fail silently so visitor UX is never impacted before SQL migration is run
  }
}
