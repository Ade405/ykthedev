import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

interface SeoRoute {
  path: string;
  title: string;
  description: string;
  type: 'website' | 'CreativeWork';
  image?: string;
  headline?: string;
}

const seoRoutes: SeoRoute[] = [
  {
    path: '/',
    title: 'Adebowale Adeyinka — Full-Stack Developer & Digital Solutions Provider',
    description: 'Full-Stack Developer and digital solutions provider creating modern web applications, business platforms, e-commerce systems, dashboards, and practical software.',
    type: 'website',
  },
  {
    path: '/projects/dukas',
    title: 'Dukas — Case Study | Adebowale Adeyinka',
    description: 'Case study of Dukas, a production full-stack student foodstuff ordering and campus delivery platform.',
    type: 'CreativeWork',
    headline: 'Student foodstuff ordering and campus delivery, engineered end to end.',
  },
  {
    path: '/projects/purpose-space-digital-agency',
    title: 'Purpose Space Digital Agency — Case Study | Adebowale Adeyinka',
    description: 'Case study of a digital agency website covering services, portfolio work, pricing, enquiries, and administrative tools.',
    type: 'CreativeWork',
    headline: 'Service positioning, enquiry flow, and brand presence built for client conversion.',
  },
  {
    path: '/projects/rectem-student-information-management-system',
    title: 'RECTEM Student Information Management System — Case Study | Adebowale Adeyinka',
    description: 'Case study of a full-stack academic system for student records, course registration, result uploads, and GPA/CGPA calculations.',
    type: 'CreativeWork',
    headline: 'Centralized academic records, 24-unit course constraints, and automated GPA/CGPA.',
  },
];

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function staticSeoPlugin(): Plugin {
  return {
    name: 'static-seo-routes',
    closeBundle() {
      const baseHtml = readFileSync(join(process.cwd(), 'dist', 'index.html'), 'utf8');

      for (const route of seoRoutes) {
        const canonical = `https://ykthedev.tech${route.path}`;
        const title = escapeHtml(route.title);
        const description = escapeHtml(route.description);
        const image = route.image
          ? (route.image.startsWith('http') ? route.image : `https://ykthedev.tech${route.image}`)
          : 'https://ykthedev.tech/assets/adebowale-portrait.webp';

        const structuredData = route.type === 'website'
          ? {
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Adebowale Adeyinka',
              jobTitle: 'Full-Stack Developer & Digital Solutions Provider',
              url: 'https://ykthedev.tech/',
              email: 'mailto:adeyinkaadebowale19@gmail.com',
              telephone: '+2349024789388',
              sameAs: ['https://github.com/yk-ade'],
            }
          : {
              '@context': 'https://schema.org',
              '@type': 'CreativeWork',
              name: route.title.replace(/ — Case Study \| Adebowale Adeyinka$/, ''),
              headline: route.headline,
              description: route.description,
              author: { '@type': 'Person', name: 'Adebowale Adeyinka' },
              url: canonical,
              image,
            };

        let html = baseHtml
          .replace(/<title>.*?<\/title>/s, `<title>${title}</title>`)
          .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${canonical}" />`)
          .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${description}" />`)
          .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="index, follow" />')
          .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`)
          .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${description}" />`)
          .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${canonical}" />`)
          .replace(/<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${route.type === 'CreativeWork' ? 'article' : 'website'}" />`)
          .replace(/<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${image}" />`)
          .replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${title}" />`)
          .replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${description}" />`)
          .replace(/<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${image}" />`)
          .replace(/<script type="application\/ld\+json">\s*<\/script>|<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`);

        const routeHeading = escapeHtml(route.type === 'website' ? 'Adebowale Adeyinka — Full-Stack Developer' : route.title.replace(/ — Case Study \| Adebowale Adeyinka$/, ''));
        const noscriptContent = `<noscript><main id="seo-content"><h1>${routeHeading}</h1><p>${description}</p><p><a href="/">Portfolio</a> · <a href="/projects/dukas">Dukas case study</a> · <a href="/projects/purpose-space-digital-agency">Purpose Space case study</a> · <a href="/projects/rectem-student-information-management-system">RECTEM case study</a></p></main></noscript>`;
        html = html.replace(/(<body[^>]*>)/, `$1${noscriptContent}`);

        const outputPath = route.path === '/'
          ? join(process.cwd(), 'dist', 'index.html')
          : join(process.cwd(), 'dist', route.path, 'index.html');
        mkdirSync(dirname(outputPath), { recursive: true });
        writeFileSync(outputPath, html, 'utf8');
      }

      const notFoundHtml = baseHtml
        .replace(/<title>.*?<\/title>/s, '<title>404 — Page Not Found | Adebowale Adeyinka</title>')
        .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex, nofollow" />')
        .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, nofollow" />')
        .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebPage","name":"404 — Page Not Found"}</script>');
      writeFileSync(join(process.cwd(), 'dist', '404.html'), notFoundHtml, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticSeoPlugin()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/@supabase')) return 'supabase';
          if (id.includes('node_modules/framer-motion')) return 'motion';
          if (id.includes('node_modules/react') || id.includes('node_modules/react-router')) {
            return 'vendor-react';
          }
        },
      },
    },
  },
});
