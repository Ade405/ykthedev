import React from 'react';
import { Briefcase, CheckCircle2, Code2, Cpu, Download, Globe2, GraduationCap, UserCheck } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Reveal } from './Reveal';

export const AboutSection: React.FC = () => {
  const { profile, about } = usePortfolio();

  const identitySpecs = [
    {
      icon: UserCheck,
      label: 'Name',
      value: profile.fullName,
    },
    {
      icon: Code2,
      label: 'Role',
      value: profile.title,
    },
    {
      icon: Globe2,
      label: 'Location & Reach',
      value: 'Nigeria · Local & International Clients',
    },
    {
      icon: GraduationCap,
      label: 'Academic Foundation',
      value: 'ND Computer Science (RECTEM, 2026)',
    },
    {
      icon: Cpu,
      label: 'Core Focus',
      value: 'Web Apps, E-Commerce, Dashboards & AI Integration',
    },
    {
      icon: Briefcase,
      label: 'Currently',
      value: 'Accepting client builds, remote roles & collaborations',
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-24 sm:py-32 lg:py-20 border-t border-[#E5DFD3] bg-[#FAF8F3]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Reference-inspired Identity Check Header */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E4DFD3]">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#1E3BB8]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#55524C]">
                Identity Check · About Me
              </span>
            </div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#868279]">
              {profile.badgeCode} — Verified Profile
            </span>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* LEFT: ARCHITECTURAL FRAMED IDENTITY CARD + SPEC SHEET */}
          <div className="lg:col-span-5">
            <Reveal delay={0.05}>
              {/* Subtle corner registration brackets like reference Frame 215 */}
              <div className="relative p-5 sm:p-6 rounded-2xl border border-[#E4DFD3] bg-[#F7F4EE]">
                <span aria-hidden="true" className="absolute -top-1.5 -left-1.5 h-3.5 w-3.5 border-t-2 border-l-2 border-[#1E3BB8]" />
                <span aria-hidden="true" className="absolute -top-1.5 -right-1.5 h-3.5 w-3.5 border-t-2 border-r-2 border-[#1E3BB8]" />
                <span aria-hidden="true" className="absolute -bottom-1.5 -left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 border-[#1E3BB8]" />
                <span aria-hidden="true" className="absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-[#1E3BB8]" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-6 divide-y sm:divide-y-0 divide-[#E6E0D4]">
                  {identitySpecs.map((spec) => {
                    const Icon = spec.icon;
                    return (
                      <div key={spec.label} className="pt-3 sm:pt-0 border-b border-[#EAE4D9] pb-3.5 last:border-b-0">
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.17em] text-[#868279] inline-flex items-center gap-1.5">
                          <Icon className="w-3 h-3 text-[#1E3BB8]" />
                          {spec.label}
                        </p>
                        <p className="mt-1.5 font-editorial text-[20px] leading-snug text-[#171719]">
                          {spec.value}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 pt-4 border-t border-[#E4DFD3] flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#6E6A61]">
                    Curriculum Vitae
                  </span>
                  <a
                    href={profile.cvUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-[#171719] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171719] hover:bg-[#171719] hover:text-white transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{profile.cvLabel}</span>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Honest Client Experience Box (Section 8) */}
            <Reveal delay={0.14}>
              <div className="mt-6 rounded-2xl border border-[#DCE3DA] bg-[#EFF3EE] p-6">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#2F4F3A]">
                  Verified Client Delivery Experience
                </p>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#1E2B22]">
                  {about.clientTrackRecord}
                </p>
              </div>
            </Reveal>
          </div>

          {/* RIGHT: EDITORIAL NARRATIVE & POSITIONING */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <h2
                id="about-heading"
                className="font-editorial text-4xl sm:text-5xl leading-[1.12] tracking-[-0.015em] text-[#171719]"
              >
                Understanding problems first,{' '}
                <span className="italic text-[#1E3BB8]">then building dependable software.</span>
              </h2>
            </Reveal>

            <div className="mt-7 space-y-4.5 text-base sm:text-[16.5px] leading-[1.78] text-[#45433E]">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={0.1 + index * 0.05}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            {/* Positioning Highlights */}
            <Reveal delay={0.25}>
              <div className="mt-9 pt-8 border-t border-[#E4DFD3]">
                <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#868279] mb-4">
                  How I Contribute to Teams &amp; Client Projects
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {about.positioningHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-[#E6E0D4] bg-[#FCFBF8] p-3.5 text-sm text-[#232326]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1E3BB8] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
