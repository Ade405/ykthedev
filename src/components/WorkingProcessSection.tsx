import React from 'react';
import { WORKING_PROCESS_STAGES } from '../data/defaultPortfolioData';
import type { ProcessStage } from '../types/portfolio';
import { Reveal } from './Reveal';

const TINT_CLASSES: Record<ProcessStage['tint'], string> = {
  cream: 'bg-[#F4EFE4] border-[#E4DCCA]',
  sage: 'bg-[#E5EDE5] border-[#CEDCCE]',
  lavender: 'bg-[#E7E9F2] border-[#D3D7E8]',
  peach: 'bg-[#F2E6DE] border-[#E4D1C4]',
  sand: 'bg-[#EDE6DA] border-[#DDD2BE]',
};

export const WorkingProcessSection: React.FC = () => {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-24 sm:py-32 lg:py-20 border-t border-[#E5DFD3] bg-[#FAF8F3]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#7A756C]">
              Working Process
            </p>
            <h2
              id="process-heading"
              className="mt-2 font-editorial text-5xl sm:text-6xl leading-[1.06] tracking-[-0.02em] text-[#171719]"
            >
              How I <span className="italic font-normal">work</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#55524C]">
              A structured five-stage engineering workflow that takes projects predictably from
              initial conversation to live production deployment.
            </p>
          </div>
        </Reveal>

        {/* Reference-matched Tinted Editorial Stage Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {WORKING_PROCESS_STAGES.map((stage, idx) => (
            <Reveal key={stage.number} delay={idx * 0.07}>
              <article
                className={`h-full rounded-[24px] border p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
                  TINT_CLASSES[stage.tint]
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#6B675E]">
                    <span>{stage.eyebrow}</span>
                    <span>{stage.number}</span>
                  </div>

                  {/* Bold sans-serif verb + italic serif subtitle just like Frame 445 */}
                  <div className="mt-5">
                    <h3 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#171719] leading-none">
                      {stage.verb}
                    </h3>
                    <p className="mt-1 font-editorial italic text-2xl sm:text-[25px] text-[#35332F] leading-tight">
                      {stage.subtitle}
                    </p>
                  </div>

                  <p className="mt-4 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#1E3BB8]">
                    Stage {stage.number} · {stage.stageTitle}
                  </p>

                  <p className="mt-3 text-xs sm:text-[13.5px] leading-relaxed text-[#46433D]">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-black/8 flex flex-wrap items-center gap-x-2 gap-y-1">
                  {stage.pillars.map((pillar, pIdx) => (
                    <React.Fragment key={pillar}>
                      <span className="font-mono-tech text-[10px] font-medium text-[#2A2926]">
                        {pillar}
                      </span>
                      {pIdx < stage.pillars.length - 1 && (
                        <span aria-hidden="true" className="text-[#8E897F] text-[10px]">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
