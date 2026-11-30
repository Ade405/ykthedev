import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Services', id: 'services' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
];

export const Navbar: React.FC = () => {
  const { profile } = usePortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (location.pathname !== '/') return;

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < 650) {
        setActiveSection(offsets[0].id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const scrollToSection = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#F7F4EE]/92 backdrop-blur-md border-b border-[#E5DFD3]/90 py-3.5'
          : 'bg-transparent py-5 sm:py-6'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4"
      >
        {/* Editorial Brand Wordmark */}
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="group inline-flex items-baseline gap-2 focus:outline-none"
        >
          <span className="text-sm sm:text-[15px] font-medium tracking-[0.26em] uppercase text-[#171719] group-hover:text-[#1E3BB8] transition-colors">
            {profile.firstName}
          </span>
          <span className="hidden sm:inline-block h-1.5 w-1.5 rounded-full bg-[#1E3BB8]" />
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative py-1 text-[11.5px] uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-[#1E3BB8]' : 'text-[#55524C] hover:text-[#171719]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#1E3BB8]"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Prominent Project Enquiry CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center rounded-full border border-[#DDD6C8] bg-[#FCFBF8] p-2.5 text-[#171719] hover:border-[#1E3BB8]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#FAF8F3] border-b border-[#E4DFD4]"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="py-2.5 text-left font-editorial text-2xl text-[#171719] hover:text-[#1E3BB8] border-b border-[#ECE7DC] flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#868279]">
                    Go →
                  </span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1E3BB8] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white"
              >
                <span>Let&apos;s Discuss Your Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
