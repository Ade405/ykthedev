import React from 'react';
import { ENGINEERING_CHALLENGES } from '../data/defaultPortfolioData';
import { Reveal } from './Reveal';

export const EngineeringApproachSection: React.FC = () => {
  return (
    <section
      id="engineering"
      aria-labelledby="engineering-heading"
      className="py-24 sm:py-32 lg:py-20 border-t border-[#E5DFD3] bg-[#FAF8F3]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#7A756C]">
              Technical Problem-Solving
            </p>
            <h2
              id="engineering-heading"
              className="mt-2 font-editorial text-4xl sm:text-5xl leading-[1.1] tracking-[-0.015em] text-[#171719]"
            >
              How real constraints shape <span className="italic text-[#1E3BB8]">my engineering decisions.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#55524C] leading-relaxed">
              Practical software engineering happens where data integrity, user permissions, validation,
              and deployment meet real users. Below are concrete problems solved across my projects.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7">
          {ENGINEERING_CHALLENGES.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <article className="h-full rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-7 flex flex-col justify-between hover:border-[#BDB5A5] transition-colors">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#ECE7DC]">
                    <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-[#1E3BB8] font-medium">
                      {item.code}
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#7A756C] truncate">
                      {item.projectContext}
                    </span>
                  </div>

                  <h3 className="mt-5 font-editorial text-2xl sm:text-[26px] leading-snug text-[#171719]">
                    {item.title}
                  </h3>

                  <dl className="mt-5 space-y-4 text-sm leading-relaxed">
                    <div>
                      <dt className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#868279]">
                        The Challenge
                      </dt>
                      <dd className="mt-1 text-[#4B4842]">{item.problem}</dd>
                    </div>

                    <div>
                      <dt className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#868279]">
                        Engineering Approach
                      </dt>
                      <dd className="mt-1 text-[#4B4842]">{item.approach}</dd>
                    </div>

                    <div>
                      <dt className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#1E3BB8]">
                        Implemented Solution
                      </dt>
                      <dd className="mt-1 text-[#1F1F22] font-medium">{item.solution}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 pt-4 border-t border-[#ECE7DC] flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#F2EEE5] px-2.5 py-1 font-mono-tech text-[10px] text-[#55524C]"
                    >
                      {tag}
                    </span>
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
