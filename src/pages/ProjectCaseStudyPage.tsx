import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import { GitHubIcon } from '../components/BrandIcons';
import { usePortfolio } from '../context/PortfolioContext';
import { trackPageView } from '../lib/analytics';
import { Navbar } from '../components/Navbar';
import { BackToTopButton, Footer } from '../components/Footer';
import { Reveal } from '../components/Reveal';
import { applySeo } from '../lib/seo';

export const ProjectCaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { projects, profile } = usePortfolio();

  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    if (project) {
      const cleanup = applySeo({
        title: `${project.title} — Case Study | ${profile.fullName}`,
        description: project.short_description,
        path: `/projects/${project.slug}`,
        type: 'article',
        image: project.cover_image_url || '/assets/adebowale-portrait.webp',
        structuredData: {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          headline: project.editorial_tagline,
          description: project.short_description,
          author: { '@type': 'Person', name: profile.fullName },
          url: `https://ykthedev.tech/projects/${project.slug}`,
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ykthedev.tech/' },
              { '@type': 'ListItem', position: 2, name: 'Selected Work', item: 'https://ykthedev.tech/#projects' },
              { '@type': 'ListItem', position: 3, name: project.title, item: `https://ykthedev.tech/projects/${project.slug}` },
            ],
          },
          image: project.cover_image_url
            ? project.cover_image_url.startsWith('http')
              ? project.cover_image_url
              : `https://ykthedev.tech${project.cover_image_url}`
            : 'https://ykthedev.tech/assets/adebowale-portrait.webp',
        },
      });
      void trackPageView(`/projects/${project.slug}`, 'case-study');
      return cleanup;
    }
  }, [profile.fullName, project]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col bg-[#F7F4EE]">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-6 pt-28 pb-20">
          <div className="max-w-md text-center rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-8">
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#868279]">
              Case Study Not Found
            </p>
            <h1 className="mt-2 font-editorial text-4xl text-[#171719]">
              Project could not be located.
            </h1>
            <p className="mt-3 text-sm text-[#55524C]">
              The project may have been renamed or removed.
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1E3BB8] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Portfolio</span>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const otherProjects = projects.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE]">
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-34 pb-24">
        <article className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
          {/* Breadcrumb Back */}
          <Reveal>
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#55524C] hover:text-[#1E3BB8] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Selected Work</span>
            </Link>
          </Reveal>

          {/* Editorial Case Study Header */}
          <Reveal delay={0.05}>
            <div className="mt-8 pb-10 border-b border-[#E4DFD3]">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#1E3BB8]">
                  Case Study {project.code_number}
                </span>
                <span className="text-[#BDB5A5]">·</span>
                <span className="font-mono-tech text-xs uppercase tracking-[0.15em] text-[#6E6A61]">
                  {project.classification}
                </span>
                <span className="rounded-full bg-[#ECE7DC] px-3 py-0.5 font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#35332E]">
                  {project.status}
                </span>
              </div>

              <h1 className="mt-4 font-editorial text-4xl sm:text-6xl leading-[1.06] tracking-[-0.02em] text-[#171719]">
                {project.title}
              </h1>

              <p className="mt-4 font-editorial italic text-2xl sm:text-3xl text-[#45423D] max-w-3xl">
                {project.editorial_tagline}
              </p>

              {/* Metadata Bar + Live / Repo Actions */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#EAE4D8]">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#868279]">
                    Project Type
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#171719]">{project.project_type}</p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#868279]">
                    My Role
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#171719]">{project.role_title}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                  {project.live_url ? (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1E3BB8] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#152B8C] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Visit Live Site</span>
                    </a>
                  ) : (
                    <span className="rounded-full border border-[#DBD4C5] bg-[#FAF8F3] px-4 py-2 font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#7A756C]">
                      Live URL Pending / Local Academic Build
                    </span>
                  )}

                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#171719] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#171719] hover:bg-[#171719] hover:text-white transition-colors"
                    >
                      <GitHubIcon className="w-3.5 h-3.5" />
                      <span>Source Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Visual Showcase Area */}
          <Reveal delay={0.1}>
            <div className="mt-10">
              {project.cover_image_url && !project.is_placeholder_visual ? (
                <figure className="overflow-hidden rounded-[26px] border border-[#DFD8C8] bg-[#FCFBF8] shadow-lg">
                  <img
                    src={project.cover_image_url}
                    alt={`${project.title} showcase`}
                    className="w-full max-h-[620px] object-contain bg-[#EDE7F6]/40 mx-auto"
                  />
                  <figcaption className="px-6 py-3.5 border-t border-[#ECE7DC] flex items-center justify-between text-xs text-[#6E6A61]">
                    <span>Authentic visual asset for {project.title}</span>
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-tech uppercase text-[10.5px] text-[#1E3BB8] hover:underline"
                      >
                        {project.live_url} ↗
                      </a>
                    )}
                  </figcaption>
                </figure>
              ) : (
                <div className="rounded-[24px] border border-dashed border-[#C7BFAE] bg-[#FAF8F3] p-8 sm:p-10">
                  <div className="flex items-start gap-3.5">
                    <ShieldAlert className="w-5 h-5 text-[#1E3BB8] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#1E3BB8]">
                        Honest Visual Placeholder Policy
                      </p>
                      <p className="mt-1.5 text-sm text-[#4A4740] leading-relaxed">
                        {project.placeholder_note ||
                          'No generic stock photography is used as fake interface screenshots. Upload verified screenshots directly in the Admin Dashboard.'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Additional Uploaded Screenshots Gallery (if present from Supabase Storage) */}
              {project.images && project.images.length > 0 && (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {project.images.map((img) => (
                    <figure
                      key={img.id}
                      className="overflow-hidden rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8]"
                    >
                      <img
                        src={img.image_url}
                        alt={img.alt_text || project.title}
                        loading="lazy"
                        className="w-full aspect-video object-cover"
                      />
                      {img.caption && (
                        <figcaption className="px-4 py-2.5 text-xs text-[#6E6A61]">
                          {img.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </Reveal>

          {/* Narrative Grid: Problem, Technologies, Contributions */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-10">
              <Reveal>
                <section>
                  <h2 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#868279]">
                    01 / Overview &amp; Purpose
                  </h2>
                  <p className="mt-3 text-base sm:text-[17px] leading-[1.8] text-[#2F2E2A]">
                    {project.short_description}
                  </p>
                </section>
              </Reveal>

              <Reveal delay={0.05}>
                <section>
                  <h2 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#868279]">
                    02 / Problem Solved
                  </h2>
                  <p className="mt-3 text-base sm:text-[17px] leading-[1.8] text-[#2F2E2A]">
                    {project.problem_solved}
                  </p>
                </section>
              </Reveal>

              <Reveal delay={0.08}>
                <section>
                  <h2 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#868279] mb-4">
                    03 / Confirmed Implemented Features
                  </h2>
                  <div className="space-y-5">
                    {project.features.map((group) => (
                      <div
                        key={group.group}
                        className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6"
                      >
                        <h3 className="font-editorial text-2xl text-[#171719] flex items-center gap-2">
                          <Layers className="w-4 h-4 text-[#1E3BB8]" />
                          <span>{group.group}</span>
                        </h3>
                        <ul className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#494640]">
                          {group.items.map((feat) => (
                            <li key={feat} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#1E3BB8] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>

              <Reveal delay={0.12}>
                <section>
                  <h2 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#868279] mb-4">
                    04 / Technical Implementation Details
                  </h2>
                  <div className="rounded-2xl border border-[#E4DFD3] bg-[#FAF8F3] p-6 space-y-3.5">
                    {project.technical_details.map((detail, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#35332F]">
                        <Cpu className="w-4 h-4 text-[#1E3BB8] shrink-0 mt-1" />
                        <p>{detail}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>
            </div>

            {/* Right Sidebar: Stack & Role Contributions */}
            <aside className="lg:col-span-5 space-y-6">
              <Reveal delay={0.08}>
                <div className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6">
                  <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#868279]">
                    Technology Stack
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#DFD8C8] bg-[#F7F4EE] px-3.5 py-1.5 text-xs font-semibold text-[#171719]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6">
                  <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#868279]">
                    My Contributions
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#43403A]">
                    {project.contributions.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3BB8] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* CTA Card */}
              <Reveal delay={0.16}>
                <div className="rounded-2xl bg-[#14287A] text-white p-7">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-blue-200">
                    Need Something Similar?
                  </p>
                  <h3 className="mt-2 font-editorial text-3xl leading-snug">
                    Let&apos;s scope your web application or platform.
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                    Share your requirements and receive a clear technical recommendation and custom
                    quotation.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/#contact')}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#14287A] hover:bg-blue-50 transition-colors cursor-pointer"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </Reveal>
            </aside>
          </div>

          {/* More Case Studies */}
          {otherProjects.length > 0 && (
            <div className="mt-20 pt-12 border-t border-[#E4DFD3]">
              <h2 className="font-editorial text-3xl text-[#171719] mb-6">
                Explore other <span className="italic">selected projects</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {otherProjects.map((other) => (
                  <Link
                    key={other.id}
                    to={`/projects/${other.slug}`}
                    className="group rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6 hover:border-[#1E3BB8] transition-colors"
                  >
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#868279]">
                      Project {other.code_number} · {other.classification}
                    </span>
                    <h3 className="mt-2 font-editorial text-2xl text-[#171719] group-hover:text-[#1E3BB8]">
                      {other.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#55524C] line-clamp-2">
                      {other.short_description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>

      <Footer />
      <BackToTopButton />
    </div>
  );
};
