import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import { trackPageView } from '../lib/analytics';
import { IntroSplash } from '../components/IntroSplash';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { ServicesSection } from '../components/ServicesSection';
import { SelectedProjectsSection } from '../components/SelectedProjectsSection';
import { EngineeringApproachSection } from '../components/EngineeringApproachSection';
import { ExperienceEducationSection } from '../components/ExperienceEducationSection';
import { WorkingProcessSection } from '../components/WorkingProcessSection';
import { ContactSection } from '../components/ContactSection';
import { BackToTopButton, Footer } from '../components/Footer';
import { applySeo } from '../lib/seo';

export const HomePage: React.FC = () => {
  const { profile } = usePortfolio();
  const location = useLocation();

  useEffect(() => {
    const cleanup = applySeo({
      title: `${profile.fullName} — ${profile.title}`,
      description: 'Full-Stack Developer and digital solutions provider creating modern web applications, business platforms, e-commerce systems, dashboards, and practical software.',
      path: '/',
      image: '/assets/adebowale-portrait.webp',
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: profile.fullName,
        jobTitle: profile.title,
        url: 'https://ykthedev.tech/',
        email: `mailto:${profile.email}`,
        telephone: profile.phone,
        sameAs: [profile.github],
      },
    });
    void trackPageView('/', 'home');
    return cleanup;
  }, [profile.fullName, profile.title, profile.email, profile.phone, profile.github]);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, [location.hash]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#171719]">
      {/* Skip-to-content accessibility link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-[#1E3BB8] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <IntroSplash name={profile.firstName} subtitle={profile.title} />
      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <SelectedProjectsSection />
        <EngineeringApproachSection />
        <SkillsSection />
        <ServicesSection />
        <ExperienceEducationSection />
        <WorkingProcessSection />
        <ContactSection />
      </main>

      <Footer />
      <BackToTopButton />
    </div>
  );
};
