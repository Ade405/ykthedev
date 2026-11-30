import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, Lock, Mail, MessageCircle } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { usePortfolio } from '../context/PortfolioContext';

export const Footer: React.FC = () => {
  const { profile } = usePortfolio();
  const location = useLocation();
  const navigate = useNavigate();

  const goSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const whatsappHref = `https://wa.me/${profile.whatsapp.replace(/[^0-9]/g, '')}`;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E4DFD3] bg-[#F2EDE2] text-[#171719]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#DFD8C8]">
          {/* Identity */}
          <div className="md:col-span-5">
            <p className="font-signature text-4xl text-[#1E3BB8]">{profile.fullName}</p>
            <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#55524C]">
              {profile.title}
            </p>
            <p className="mt-4 text-sm text-[#55524C] max-w-sm leading-relaxed">
              Practical full-stack software development, business websites, e-commerce platforms,
              and administrative systems built for lasting value.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#7A756C] mb-3.5">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[#3E3C37]">
              {[
                ['Home', 'home'],
                ['About', 'about'],
                ['Skills', 'skills'],
                ['Services', 'services'],
                ['Projects', 'projects'],
                ['Experience', 'experience'],
                ['Process', 'process'],
                ['Contact', 'contact'],
              ].map(([label, id]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => goSection(id)}
                    className="hover:text-[#1E3BB8] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Social */}
          <div className="md:col-span-4">
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#7A756C] mb-3.5">
              Direct Contact
            </p>
            <ul className="space-y-2.5 text-sm text-[#3E3C37]">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#1E3BB8] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#1E3BB8]" />
                  <span>{profile.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#1E3BB8] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-700" />
                  <span>{profile.whatsapp} (Phone &amp; WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#1E3BB8] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>github.com/yk-ade</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E6A61]">
          <p>
            &copy; {currentYear} {profile.fullName}. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]">
              Let&apos;s Create Something People Remember
            </span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.15em] text-[#7A756C] hover:text-[#1E3BB8] transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const BackToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D7D0C1] bg-[#FCFBF8]/95 text-[#171719] shadow-lg hover:bg-[#1E3BB8] hover:text-white hover:border-[#1E3BB8] transition-all cursor-pointer"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
};
