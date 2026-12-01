export interface SeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  robots?: 'index, follow' | 'noindex, nofollow';
  structuredData?: Record<string, unknown>;
}

const SITE_ORIGIN = 'https://ykthedev.tech';
const DEFAULT_IMAGE = `${SITE_ORIGIN}/assets/adebowale-portrait.webp`;

function ensureMeta(selector: string, attribute: 'name' | 'property', key: string): HTMLMetaElement {
  let element = document.head.querySelector<HTMLMetaElement>(`${selector}[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  return element;
}

function ensureLink(rel: string): HTMLLinkElement {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.rel = rel;
    document.head.appendChild(element);
  }
  return element;
}

export function applySeo(options: SeoOptions): () => void {
  const canonicalUrl = new URL(options.path, SITE_ORIGIN).toString();
  const imageUrl = options.image?.startsWith('http')
    ? options.image
    : new URL(options.image || '/assets/adebowale-portrait.webp', SITE_ORIGIN).toString();

  document.title = options.title;

  ensureLink('canonical').href = canonicalUrl;
  ensureMeta('meta', 'name', 'description').content = options.description;
  ensureMeta('meta', 'name', 'robots').content = options.robots || 'index, follow';
  ensureMeta('meta', 'property', 'og:title').setAttribute('content', options.title);
  ensureMeta('meta', 'property', 'og:description').setAttribute('content', options.description);
  ensureMeta('meta', 'property', 'og:url').setAttribute('content', canonicalUrl);
  ensureMeta('meta', 'property', 'og:type').setAttribute('content', options.type || 'website');
  ensureMeta('meta', 'property', 'og:image').setAttribute('content', imageUrl);
  ensureMeta('meta', 'property', 'og:locale').setAttribute('content', 'en_NG');
  ensureMeta('meta', 'name', 'twitter:card').setAttribute('content', 'summary_large_image');
  ensureMeta('meta', 'name', 'twitter:title').setAttribute('content', options.title);
  ensureMeta('meta', 'name', 'twitter:description').setAttribute('content', options.description);
  ensureMeta('meta', 'name', 'twitter:image').setAttribute('content', imageUrl);

  let structuredElement = document.head.querySelector<HTMLScriptElement>('script[data-seo-structured-data]');
  if (!structuredElement) {
    structuredElement = document.createElement('script');
    structuredElement.type = 'application/ld+json';
    structuredElement.setAttribute('data-seo-structured-data', 'true');
    document.head.appendChild(structuredElement);
  }

  structuredElement.textContent = options.structuredData
    ? JSON.stringify(options.structuredData)
    : '';

  return () => {
    ensureMeta('meta', 'name', 'robots').content = 'index, follow';
    structuredElement!.textContent = '';
  };
}

export const DEFAULT_SEO_IMAGE = DEFAULT_IMAGE;
