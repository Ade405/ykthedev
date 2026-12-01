import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import type { SkillCategory } from '../types/portfolio';
import { Reveal } from './Reveal';

const ORDERED_CATEGORIES: { category: SkillCategory; code: string; subtitle: string }[] = [
  {
    category: 'Programming Languages',
    code: '01',
    subtitle: 'Core languages with honest qualitative proficiency',
  },
  {
    category: 'Frameworks & Libraries',
    code: '02',
    subtitle: 'Modern frontend & runtime ecosystems',
  },
  {
    category: 'Databases & Backend',
    code: '03',
    subtitle: 'Relational persistence, cloud BaaS & authentication',
  },
  {
    category: 'Other Technical Skills',
    code: '04',
    subtitle: 'APIs, version control, containers, security & AI',
  },
  {
    category: 'Areas of Strength',
    code: '05',
    subtitle: 'Practical engineering disciplines across the stack',
  },
  {
    category: 'Development Tools',
    code: '06',
    subtitle: 'Daily editors, testing utilities & cloud hosting',
  },
];

const SKILL_CARD_STYLES = [
  'bg-[#F3EEE7]',
  'bg-[#ECEEF5]',
  'bg-[#EAF0EA]',
  'bg-[#F2EDEF]',
  'bg-[#F2EFE6]',
  'bg-[#EAF0F0]',
];

export const SkillsSection: React.FC = () => {
  const { skills } = usePortfolio();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-24 sm:py-32 lg:py-20 border-t border-[#E5DFD3] bg-[#F7F4EE]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E4DFD3]">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#7A756C]">
                Technical Capabilities
              </p>
              <h2
                id="skills-heading"
                className="mt-2 font-editorial text-4xl sm:text-5xl leading-[1.08] tracking-[-0.015em] text-[#171719]"
              >
                Skills &amp; <span className="italic font-normal">technologies</span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#55524C] leading-relaxed">
              Organized into practical engineering domains — represented honestly without arbitrary
              percentage bars.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ORDERED_CATEGORIES.map((group, idx) => {
            const groupSkills = skills
              .filter((s) => s.category === group.category)
              .sort((a, b) => a.sort_order - b.sort_order);

            return (
              <Reveal key={group.category} delay={idx * 0.06}>
                <div className={`h-full rounded-xl border border-white/80 ${SKILL_CARD_STYLES[idx % SKILL_CARD_STYLES.length]} p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1`}>
                  <div>
                    <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#868279]">
                      <span>Category {group.code}</span>
                      <span>{groupSkills.length} items</span>
                    </div>

                    <h3 className="mt-3 font-editorial text-2xl sm:text-[26px] text-[#171719]">
                      {group.category}
                    </h3>
                    <p className="mt-1 text-xs text-[#6E6A61]">{group.subtitle}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {groupSkills.map((skill) => (
                        <span
                          key={skill.id}
                          className="inline-flex items-center gap-2 rounded-full border border-[#E3DDD0] bg-[#F7F4EE] px-3.5 py-1.5 text-xs font-medium text-[#1F1F22]"
                        >
                          <span>{skill.name}</span>
                          {skill.level_label && (
                            <span className="rounded-full bg-[#1E3BB8]/10 px-2 py-0.5 font-mono-tech text-[9.5px] uppercase tracking-[0.1em] text-[#1E3BB8]">
                              {skill.level_label}
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
