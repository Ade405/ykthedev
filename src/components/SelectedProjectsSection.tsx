import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Layers, ShieldCheck } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { usePortfolio } from '../context/PortfolioContext';
import type { ProjectItem } from '../types/portfolio';
import { Reveal } from './Reveal';

const CARD_THEME_STYLES: Record<
  ProjectItem['card_theme'],
  {
    wrapper: string;
    eyebrow: string;
    title: string;
    body: string;
    pill: string;
    watermark: string;
    cta: string;
  }
> = {
  cobalt: {
    wrapper:
      'bg-gradient-to-br from-[#E9EAF3] via-[#E5E7F1] to-[#DFE2EE] text-[#24243A] border-[#D8DBE8]',
    eyebrow: 'text-[#65657E]',
    title: 'text-[#24243A]',
    body: 'text-[#55556A]',
    pill: 'bg-white/75 text-[#34344B] border-[#D6D8E5]',
    watermark: 'text-[#24243A]/[0.045]',
    cta: 'bg-[#34344B] text-white hover:bg-[#24243A]',
  },
  sage: {
    wrapper:
      'bg-gradient-to-br from-[#EDF1EB] via-[#E7EEE7] to-[#E0E9E0] text-[#172119] border-[#D4E0D5]',
    eyebrow: 'text-[#445C49]',
    title: 'text-[#141E16]',
    body: 'text-[#2E3F32]',
    pill: 'bg-white/70 text-[#1F2E23] border-[#BDCEBF]',
    watermark: 'text-[#172119]/[0.055]',
    cta: 'bg-[#172119] text-white hover:bg-[#263629]',
  },
  sand: {
    wrapper:
      'bg-gradient-to-br from-[#F4EFE7] via-[#F0E9DF] to-[#EAE2D5] text-[#221D15] border-[#E3D9CA]',
    eyebrow: 'text-[#6E5F49]',
    title: 'text-[#1E1912]',
    body: 'text-[#433A2D]',
    pill: 'bg-white/65 text-[#2B241A] border-[#D3C3A8]',
    watermark: 'text-[#221D15]/[0.055]',
    cta: 'bg-[#1E1912] text-white hover:bg-[#332B20]',
  },
  cream: {
    wrapper:
      'bg-gradient-to-br from-[#F2EDF0] via-[#EEE8ED] to-[#E9E2E9] text-[#29232B] border-[#E0D8E0]',
    eyebrow: 'text-[#6E6A61]',
    title: 'text-[#29232B]',
    body: 'text-[#524A54]',
    pill: 'bg-white/80 text-[#29232B] border-[#DDD5DF]',
    watermark: 'text-[#171719]/[0.05]',
    cta: 'bg-[#49424D] text-white hover:bg-[#302A34]',
  },
};

const ArchitecturalPreviewPlaceholder: React.FC<{ project: ProjectItem }> = ({ project }) => {
  return (
    <div className="relative h-full min-h-[250px] w-full rounded-2xl border border-current/15 bg-white/55 backdrop-blur-xs p-5 flex flex-col justify-between overflow-hidden text-[#171719]">
      {/* Browser top bar */}
      <div className="flex items-center justify-between border-b border-black/10 pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-black/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
        </div>
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.15em] text-[#55524C] px-2.5 py-0.5 rounded-full bg-black/5">
          Verified System Blueprint · Screenshot Slot
        </span>
      </div>

      {/* Honest Architectural Diagram Summary */}
      <div className="my-4 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#1E3BB8]">
          <Layers className="w-4 h-4" />
          <span>{project.project_type}</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {project.features.slice(0, 2).map((fg) => (
            <div
              key={fg.group}
              className="rounded-xl border border-black/10 bg-white/80 p-3"
            >
              <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#6E6A61]">
                {fg.group}
              </p>
              <ul className="mt-1.5 space-y-1 text-[11.5px] text-[#222225]">
                {fg.items.slice(0, 3).map((item) => (
                  <li key={item} className="truncate">• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-2.5 border-t border-black/10 flex items-center justify-between gap-2 text-[10.5px] text-[#55524C]">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#1E3BB8]" />
          Authentic preview placeholder (upload screenshot in Admin)
        </span>
        <span className="font-mono-tech uppercase">{project.code_number}</span>
      </div>
    </div>
  );
};

export const SelectedProjectsSection: React.FC = () => {
  const { projects } = usePortfolio();
  const [activeIndex, setActiveIndex] = useState(0);

  const featuredProjects = projects.filter((p) => p.featured !== false);
  const safeIndex = featuredProjects.length > 0 ? activeIndex % featuredProjects.length : 0;
  const activeProject = featuredProjects[safeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % featuredProjects.length);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-24 sm:py-32 lg:py-20 border-t border-[#E5DFD3] bg-[#F7F4EE] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Reference-matched Centered Editorial Header */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#7A756C]">
              Case Studies
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-editorial text-5xl sm:text-6xl leading-[1.06] tracking-[-0.02em] text-[#171719]"
            >
              Selected <span className="italic font-normal">work</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#55524C]">
              Real software systems engineered across campus e-commerce, digital agency operations,
              and academic record management.
            </p>
          </div>
        </Reveal>

        {/* Project Switcher Tabs + Prev/Next Controls (Reference Carousel Feel) */}
        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Featured Projects"
              className="flex flex-wrap items-center gap-2"
            >
              {featuredProjects.map((proj, idx) => {
                const selected = idx === safeIndex;
                return (
                  <button
                    key={proj.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer border ${
                      selected
                        ? 'bg-[#171719] text-white border-[#171719] shadow-xs'
                        : 'bg-[#FCFBF8] text-[#55524C] border-[#DFD9CC] hover:border-[#171719]'
                    }`}
                  >
                    <span className="font-mono-tech mr-1.5 opacity-70">{proj.code_number}</span>
                    {proj.title}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DBD4C6] bg-[#FCFBF8] text-[#171719] hover:border-[#1E3BB8] hover:text-[#1E3BB8] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DBD4C6] bg-[#FCFBF8] text-[#171719] hover:border-[#1E3BB8] hover:text-[#1E3BB8] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Featured Editorial Showcase Stage (Inspired by Reference Video Frame 365) */}
        {activeProject && (
          <div className="mt-7 relative">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeProject.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`relative overflow-hidden rounded-[28px] border p-6 sm:p-10 lg:p-12 shadow-xl ${
                  CARD_THEME_STYLES[activeProject.card_theme].wrapper
                }`}
              >
                {/* Giant Editorial Watermark Title at bottom like HAVEN / PULSE / UTSAV */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none select-none absolute -bottom-8 left-6 font-editorial font-semibold uppercase text-[88px] sm:text-[140px] lg:text-[180px] leading-none tracking-tight ${
                    CARD_THEME_STYLES[activeProject.card_theme].watermark
                  }`}
                >
                  {activeProject.title.split(' ')[0]}
                </span>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Left Narrative & Tech */}
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`font-mono-tech text-[11px] uppercase tracking-[0.2em] ${
                          CARD_THEME_STYLES[activeProject.card_theme].eyebrow
                        }`}
                      >
                        Project {activeProject.code_number} · {activeProject.classification}
                      </span>
                      <span
                        className={`rounded-full border px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.15em] ${
                          CARD_THEME_STYLES[activeProject.card_theme].pill
                        }`}
                      >
                        {activeProject.status}
                      </span>
                    </div>

                    <h3
                      className={`mt-4 text-2xl sm:text-3xl font-semibold tracking-tight ${
                        CARD_THEME_STYLES[activeProject.card_theme].title
                      }`}
                    >
                      {activeProject.title}
                    </h3>

                    <p
                      className={`mt-3 font-editorial text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] ${
                        CARD_THEME_STYLES[activeProject.card_theme].title
                      }`}
                    >
                      {activeProject.editorial_tagline}
                    </p>

                    <p
                      className={`mt-4 text-sm sm:text-[15.5px] leading-relaxed max-w-2xl ${
                        CARD_THEME_STYLES[activeProject.card_theme].body
                      }`}
                    >
                      {activeProject.short_description}
                    </p>

                    <div className="mt-5">
                      <p
                        className={`font-mono-tech text-[10px] uppercase tracking-[0.16em] mb-2 ${
                          CARD_THEME_STYLES[activeProject.card_theme].eyebrow
                        }`}
                      >
                        Role: {activeProject.role_title}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-full border px-3 py-1 text-xs font-medium ${
                              CARD_THEME_STYLES[activeProject.card_theme].pill
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                      <Link
                        to={`/projects/${activeProject.slug}`}
                        className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all shadow-sm ${
                          CARD_THEME_STYLES[activeProject.card_theme].cta
                        }`}
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>

                      {activeProject.live_url && (
                        <a
                          href={activeProject.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-opacity hover:opacity-85 ${
                            CARD_THEME_STYLES[activeProject.card_theme].pill
                          }`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Website</span>
                        </a>
                      )}

                      {activeProject.github_url && (
                        <a
                          href={activeProject.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-opacity hover:opacity-85 ${
                            CARD_THEME_STYLES[activeProject.card_theme].pill
                          }`}
                        >
                          <GitHubIcon className="w-3.5 h-3.5" />
                          <span>Repository</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Visual Preview */}
                  <div className="lg:col-span-5">
                    {activeProject.cover_image_url && !activeProject.is_placeholder_visual ? (
                      <Link
                        to={`/projects/${activeProject.slug}`}
                        className="block group overflow-hidden rounded-2xl border border-white/20 bg-black/15 shadow-2xl"
                      >
                        <img
                          src={activeProject.cover_image_url}
                          alt={`${activeProject.title} showcase preview`}
                          loading="lazy"
                          decoding="async"
                          className="w-full aspect-square sm:aspect-[4/3.6] object-cover group-hover:scale-[1.03] transition-transform duration-700"
                        />
                      </Link>
                    ) : (
                      <ArchitecturalPreviewPlaceholder project={activeProject} />
                    )}
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        )}

        {/* Complete 3-Project Editorial Overview Grid Below Stage so all 3 projects are scannable at once */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08}>
              <div
                onClick={() => setActiveIndex(idx)}
                className={`group h-full rounded-2xl border p-6 transition-all cursor-pointer flex flex-col justify-between ${
                  idx === safeIndex
                    ? 'border-[#1E3BB8] bg-[#FCFBF8] shadow-md'
                    : 'border-[#E4DFD3] bg-[#FAF8F3] hover:border-[#BDB5A5]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-[#7A756C]">
                    <span>Project {project.code_number}</span>
                    <span>{project.status}</span>
                  </div>

                  <h3 className="mt-3 font-editorial text-2xl sm:text-[26px] font-medium text-[#171719] group-hover:text-[#1E3BB8] transition-colors leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-xs font-medium uppercase tracking-[0.12em] text-[#6E6A61]">
                    {project.project_type}
                  </p>

                  <p className="mt-3 text-sm text-[#55524C] leading-relaxed line-clamp-3">
                    {project.short_description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#ECE7DC] flex items-center justify-between gap-2">
                  <Link
                    to={`/projects/${project.slug}`}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#1E3BB8] hover:underline"
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="p-1.5 rounded-full text-[#55524C] hover:text-[#171719] hover:bg-[#EFEAE0]"
                      >
                        <GitHubIcon className="w-4 h-4" />
                      </a>
                    )}
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live website`}
                        className="p-1.5 rounded-full text-[#55524C] hover:text-[#1E3BB8] hover:bg-[#EFEAE0]"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
