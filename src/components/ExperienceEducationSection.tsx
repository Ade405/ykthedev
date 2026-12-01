import React, { useEffect, useState } from 'react';
import { ExternalLink, Eye, GraduationCap, Network, Terminal, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Reveal } from './Reveal';

export const ExperienceEducationSection: React.FC = () => {
  const { experiences, education } = usePortfolio();
  const [previewCertificate, setPreviewCertificate] = useState<{ title: string; url: string } | null>(null);

  const sortedExp = [...experiences].sort((a, b) => a.sort_order - b.sort_order);
  const sortedEdu = [...education].sort((a, b) => a.sort_order - b.sort_order);

  useEffect(() => {
    if (!previewCertificate) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreviewCertificate(null);
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [previewCertificate]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-24 sm:py-32 lg:py-20 border-t border-[#E5DFD3] bg-[#F7F4EE]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* LEFT 7 COLS: PROFESSIONAL EXPERIENCE TIMELINE */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#7A756C]">
                Professional Timeline
              </p>
              <h2
                id="experience-heading"
                className="mt-2 font-editorial text-4xl sm:text-5xl leading-[1.08] tracking-[-0.015em] text-[#171719]"
              >
                Practical <span className="italic font-normal">experience</span>
              </h2>
            </Reveal>

            <div className="mt-10 relative border-l border-[#D8D1C2] pl-7 sm:pl-9 space-y-10">
              {sortedExp.map((exp, idx) => (
                <Reveal key={exp.id} delay={idx * 0.08}>
                  <article className="relative rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6 sm:p-7">
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[35px] sm:-left-[43px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#F7F4EE] ${
                        exp.is_primary_software_role ? 'bg-[#1E3BB8]' : 'bg-[#7A756C]'
                      }`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.15em] ${
                          exp.is_primary_software_role
                            ? 'bg-[#1E3BB8]/10 text-[#1E3BB8]'
                            : 'bg-[#ECE7DC] text-[#5E5A52]'
                        }`}
                      >
                        {exp.is_primary_software_role ? (
                          <Terminal className="w-3 h-3" />
                        ) : (
                          <Network className="w-3 h-3" />
                        )}
                        {exp.track_note || (exp.is_primary_software_role ? 'Software Engineering' : 'Technical Infrastructure')}
                      </span>

                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#7A756C]">
                        {exp.period_label}
                      </span>
                    </div>

                    <h3 className="mt-4 font-editorial text-2xl sm:text-3xl text-[#171719]">
                      {exp.position}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-[#42403B]">{exp.company}</p>

                    <ul className="mt-4 space-y-2 text-sm text-[#55524C] leading-relaxed">
                      {exp.responsibilities.map((resp) => (
                        <li key={resp} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3BB8] shrink-0" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* RIGHT 5 COLS: ACADEMIC QUALIFICATION (SUBTLE & PROPORTIONATE) */}
          <div id="education" className="lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#7A756C]">
                Academic Foundation
              </p>
              <h2 className="mt-2 font-editorial text-4xl sm:text-5xl leading-[1.08] tracking-[-0.015em] text-[#171719]">
                Education
              </h2>
            </Reveal>

            <div className="mt-10 space-y-6">
              {sortedEdu.map((edu) => (
                <Reveal key={edu.id} delay={0.15}>
                  <div className="rounded-2xl border border-[#E4DFD3] bg-[#FAF8F3] p-7">
                    <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E6E0D4]">
                      <span className="inline-flex items-center gap-2 font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-[#1E3BB8]">
                        <GraduationCap className="w-4 h-4" />
                        {edu.short_name || 'Computer Science'}
                      </span>
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#7A756C]">
                        Completed {edu.completion_year}
                      </span>
                    </div>

                    <h3 className="mt-4 font-editorial text-2xl sm:text-[28px] leading-snug text-[#171719]">
                      {edu.qualification}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#4A4741]">{edu.institution}</p>

                    <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-[#FCFBF8] border border-[#E6E0D4] p-4">
                      {edu.grade && (
                        <div>
                          <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.16em] text-[#868279]">
                            Classification
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-[#171719]">{edu.grade}</p>
                        </div>
                      )}
                      {edu.cgpa && (
                        <div>
                          <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.16em] text-[#868279]">
                            CGPA
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-[#171719]">{edu.cgpa}</p>
                        </div>
                      )}
                    </div>

                    {edu.notes && (
                      <p className="mt-4 text-xs sm:text-[13.5px] leading-relaxed text-[#5E5A52]">
                        {edu.notes}
                      </p>
                    )}
                    {edu.certificate_url && (
                      <div className="mt-5 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPreviewCertificate({ title: edu.qualification, url: edu.certificate_url! })}
                          className="inline-flex items-center gap-2 rounded-full border border-[#1E3BB8]/30 px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#1E3BB8] transition-colors hover:bg-[#1E3BB8] hover:text-white cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Preview certificate</span>
                        </button>
                        <a
                          href={edu.certificate_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#68645C] transition-colors hover:text-[#1E3BB8]"
                        >
                          <span>Open</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {previewCertificate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview: ${previewCertificate.title}`}
          className="fixed inset-0 z-[140] flex items-center justify-center bg-[#171719]/75 p-4 sm:p-8"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setPreviewCertificate(null);
          }}
        >
          <div className="flex h-[min(82vh,780px)] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#FCFBF8] shadow-2xl">
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#E4DFD3] px-4 py-3 sm:px-5">
              <p className="truncate font-editorial text-lg sm:text-xl text-[#171719]">
                {previewCertificate.title}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={previewCertificate.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E4DFD3] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#55524C] hover:border-[#1E3BB8] hover:text-[#1E3BB8]"
                >
                  Open full
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewCertificate(null)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E4DFD3] text-[#55524C] hover:border-[#1E3BB8] hover:text-[#1E3BB8] cursor-pointer"
                  aria-label="Close certificate preview"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="min-h-0 flex-1 bg-[#EDE9DF] p-2 sm:p-4">
              {/\.pdf(?:$|[?#])/i.test(previewCertificate.url) || previewCertificate.url.startsWith('data:application/pdf') ? (
                <iframe
                  src={previewCertificate.url}
                  title={`Certificate preview: ${previewCertificate.title}`}
                  className="h-full w-full rounded-lg border border-[#D8D1C2] bg-white"
                />
              ) : (
                <div className="flex h-full items-center justify-center overflow-auto">
                  <img
                    src={previewCertificate.url}
                    alt={previewCertificate.title}
                    className="max-h-full max-w-full object-contain rounded-lg shadow-lg"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
