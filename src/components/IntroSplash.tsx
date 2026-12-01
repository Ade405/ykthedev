import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const INTRO_SESSION_KEY = 'aa_portfolio_intro_seen_v1';

interface IntroSplashProps {
  name: string;
  subtitle: string;
}

export const IntroSplash: React.FC<IntroSplashProps> = ({ name, subtitle }) => {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem(INTRO_SESSION_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const duration = prefersReducedMotion ? 0 : 900;
    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem(INTRO_SESSION_KEY, '1');
      } catch {
        // ignore
      }
    }, duration);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: prefersReducedMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] } }}
          onClick={() => setVisible(false)}
          role="presentation"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F7F4EE] px-6 select-none cursor-pointer"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <p className="font-signature text-6xl sm:text-7xl md:text-8xl text-[#1E3BB8] leading-tight tracking-wide">
              {name}
            </p>
            <p className="mt-2 font-editorial italic text-lg sm:text-xl text-[#55524C]">
              {subtitle}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="absolute bottom-9 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#868279]"
          >
            Portfolio {new Date().getFullYear()}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
