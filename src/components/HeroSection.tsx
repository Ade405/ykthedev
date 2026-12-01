import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { HangingIdBadge } from './HangingIdBadge';

export const HeroSection: React.FC = () => {
  const { profile } = usePortfolio();
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const badgeY = useTransform(scrollY, [0, 650], [0, prefersReducedMotion ? 0 : 54]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-[82vh] pt-28 sm:pt-32 pb-20 lg:pb-14 overflow-hidden paper-grain flex items-center"
    >
      <div className="mx-auto max-w-6xl w-full px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 mb-5"
            >
              <span className="h-px w-7 bg-[#9B9486]" />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#6B675E]">
                {profile.heroEyebrow}
              </span>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="font-editorial text-[clamp(2.75rem,5.3vw,4.5rem)] leading-[1.04] tracking-[-0.035em] text-[#20201F]">
                Hello, <span className="italic">{profile.firstName}.</span>
              </h1>
              <p className="mt-4 max-w-xl font-editorial text-2xl sm:text-[30px] leading-snug italic text-[#4F4C46]">
                {profile.heroHeadline}
              </p>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-lg text-sm sm:text-[15px] leading-[1.8] text-[#68645C]"
            >
              {profile.heroSupporting}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-5"
            >
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="group inline-flex items-center gap-2 border-b border-[#8A867D] pb-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#292825] hover:border-[#1E3BB8] hover:text-[#1E3BB8] transition-colors cursor-pointer"
              >
                <span>{profile.primaryCta}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center gap-2 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#68645C] hover:text-[#1E3BB8] transition-colors cursor-pointer"
              >
                <span>{profile.secondaryCta}</span>
                <ArrowDownRight className="w-3.5 h-3.5 text-[#6D6887] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </button>
            </motion.div>
          </div>

          <motion.div
            style={{ y: badgeY }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: -28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <HangingIdBadge profile={profile} variant="portrait" showLanyard interactiveTilt />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
