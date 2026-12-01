import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { applySeo } from '../lib/seo';

export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    return applySeo({
      title: '404 — Page Not Found | Adebowale Adeyinka',
      description: 'The requested portfolio page could not be found.',
      path: window.location.pathname,
      robots: 'noindex, nofollow',
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-6 pt-28 pb-20 paper-grain">
        <div className="max-w-lg w-full text-center rounded-[28px] border border-[#E4DFD3] bg-[#FCFBF8] p-10 sm:p-12 shadow-sm">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1E3BB8]/10 text-[#1E3BB8]">
            <Compass className="w-6 h-6" />
          </span>

          <p className="mt-5 font-mono-tech text-xs uppercase tracking-[0.24em] text-[#868279]">
            Error 404
          </p>

          <h1 className="mt-2 font-editorial text-4xl sm:text-5xl text-[#171719]">
            This page has <span className="italic text-[#1E3BB8]">moved or doesn&apos;t exist.</span>
          </h1>

          <p className="mt-4 text-sm text-[#55524C] leading-relaxed">
            Let&apos;s get you back to Adebowale Adeyinka&apos;s portfolio, selected projects, or
            project enquiry form.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#1E3BB8] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#152B8C] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </Link>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#171719] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#171719] hover:bg-[#171719] hover:text-white transition-colors"
            >
              <span>Contact Adebowale</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
