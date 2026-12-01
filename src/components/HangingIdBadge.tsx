import React, { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { ArrowUpRight, Download, Mail, MessageCircle, Wifi } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import type { ProfileContent } from '../types/portfolio';

interface HangingIdBadgeProps {
  profile: ProfileContent;
  variant?: 'portrait' | 'contact';
  showLanyard?: boolean;
  interactiveTilt?: boolean;
  className?: string;
}

export const HangingIdBadge: React.FC<HangingIdBadgeProps> = ({
  profile,
  variant = 'portrait',
  showLanyard = true,
  interactiveTilt = true,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [flipped, setFlipped] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactiveTilt || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const whatsappHref = `https://wa.me/${profile.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    "Hello Adebowale, I visited your portfolio and would like to discuss a project."
  )}`;

  const showContactFace = variant === 'contact' || flipped;

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      {/* Lanyard Cord & Metallic Clasp */}
      {showLanyard && (
        <div aria-hidden="true" className="flex flex-col items-center pointer-events-none select-none -mb-2.5 z-10">
          <div className="w-[2px] h-12 sm:h-16 bg-gradient-to-b from-[#D5CEC0]/40 via-[#BDB5A5] to-[#9E9585]" />
          <div className="w-3.5 h-4 rounded-sm border border-[#A59D8E] bg-gradient-to-b from-[#FAF8F4] to-[#D9D2C4] shadow-xs" />
          <div className="w-7 h-2 rounded-full bg-[#2B2B2F]/85 -mt-0.5 shadow-inner" />
        </div>
      )}

      <div className={prefersReducedMotion ? '' : 'animate-pendulum'}>
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={
            interactiveTilt && !prefersReducedMotion
              ? { rotateX, rotateY, transformPerspective: 1100 }
              : undefined
          }
          className="id-badge-surface relative w-[250px] sm:w-[270px] min-h-[456px] rounded-[18px] border border-[#E4DFD3] p-4 sm:p-5 transition-shadow duration-300 hover:shadow-2xl"
        >
          {/* Die-cut badge slot punch */}
          <div
            aria-hidden="true"
            className="mx-auto mb-4 h-2 w-12 rounded-full bg-[#E6E0D4] shadow-inner border border-[#D6CFC0]/70"
          />

          <AnimatePresence initial={false} mode="wait">
            {!showContactFace ? (
              /* FRONT FACE: PORTRAIT STUDIO ID PASS */
              <motion.div
                key="portrait-face"
                initial={prefersReducedMotion ? false : { opacity: 0, rotateY: -90, scale: 0.96 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: 90, scale: 0.96 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 1100 }}
              >
              <div className="flex items-center justify-between text-[11px] tracking-[0.22em] uppercase text-[#171719] font-medium mb-3.5">
                <span>{profile.firstName}</span>
                <span className="inline-flex items-center gap-1.5 text-[#6E6A61]">
                  <Wifi className="w-3.5 h-3.5 rotate-90 text-[#1E3BB8]" aria-hidden="true" />
                </span>
              </div>

              {/* Portrait Frame */}
              <div className="relative overflow-hidden rounded-[14px] bg-[#1D1F26] aspect-[4/4.25] border border-[#DFD9CC]">
                <img
                  src={profile.portraitUrl}
                  alt={`${profile.fullName} — ${profile.title}`}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/8 rounded-[14px]" />
              </div>

              {/* Name + Role + Real QR Code */}
              <div className="mt-4 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-editorial text-[26px] leading-none font-medium text-[#171719] tracking-tight truncate">
                    {profile.firstName}
                  </p>
                  <p className="mt-1 font-mono-tech text-[9.5px] uppercase tracking-[0.16em] text-[#6A665E] leading-snug">
                    Full-Stack Developer
                  </p>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Scan or click to connect on WhatsApp"
                  className="shrink-0 rounded-md bg-white p-1.5 border border-[#E5DFD3] hover:border-[#1E3BB8] transition-colors"
                >
                  <QRCodeSVG
                    value={whatsappHref}
                    size={44}
                    bgColor="#FFFFFF"
                    fgColor="#171719"
                    level="M"
                  />
                </a>
              </div>

              {/* Availability & Serial Footer */}
              <div className="mt-4 pt-3 border-t border-[#E6E1D6] flex items-center justify-between text-[10px] font-mono-tech text-[#6A665E]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  Available
                </span>
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="uppercase tracking-[0.14em] text-[#1E3BB8] hover:underline cursor-pointer"
                >
                  Flip ↻
                </button>
              </div>
              </motion.div>
            ) : (
              /* BACK / CONTACT FACE: MATCHES CLOSING FRAME OF REFERENCE VIDEO */
              <motion.div
                key="contact-face"
                initial={prefersReducedMotion ? false : { opacity: 0, rotateY: 90, scale: 0.96 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: -90, scale: 0.96 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 1100 }}
              >
              <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#7A766D] mb-3">
                <span>Contact Pass</span>
                <span>{profile.badgeCode}</span>
              </div>

              <div className="pb-3.5 border-b border-[#E6E1D6]">
                <p className="text-lg tracking-[0.18em] uppercase font-medium text-[#171719]">
                  {profile.firstName}
                </p>
                <p className="mt-0.5 font-mono-tech text-[9.5px] uppercase tracking-[0.15em] text-[#6E6A61]">
                  Full-Stack &amp; Digital Solutions
                </p>
              </div>

              <div className="divide-y divide-[#ECE7DC] text-xs my-1">
                <a
                  href={`mailto:${profile.email}`}
                  className="py-2.5 flex items-center justify-between gap-2 group hover:text-[#1E3BB8] transition-colors"
                >
                  <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#868279] shrink-0">
                    Email
                  </span>
                  <span className="truncate font-medium text-[#171719] group-hover:text-[#1E3BB8] inline-flex items-center gap-1">
                    <Mail className="w-3 h-3 shrink-0" />
                    <span className="truncate max-w-[165px]">{profile.email}</span>
                  </span>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 flex items-center justify-between gap-2 group hover:text-[#1E3BB8] transition-colors"
                >
                  <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#868279] shrink-0">
                    WhatsApp
                  </span>
                  <span className="font-medium text-[#171719] group-hover:text-[#1E3BB8] inline-flex items-center gap-1">
                    <MessageCircle className="w-3 h-3 shrink-0" />
                    {profile.whatsapp}
                    <ArrowUpRight className="w-3 h-3 opacity-60" />
                  </span>
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 flex items-center justify-between gap-2 group hover:text-[#1E3BB8] transition-colors"
                >
                  <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#868279] shrink-0">
                    GitHub
                  </span>
                  <span className="font-medium text-[#171719] group-hover:text-[#1E3BB8] inline-flex items-center gap-1">
                    <GitHubIcon className="w-3 h-3 shrink-0" />
                    github.com/yk-ade
                    <ArrowUpRight className="w-3 h-3 opacity-60" />
                  </span>
                </a>

                <a
                  href={profile.cvUrl}
                  download
                  className="py-2.5 flex items-center justify-between gap-2 group hover:text-[#1E3BB8] transition-colors"
                >
                  <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#868279] shrink-0">
                    Resume
                  </span>
                  <span className="font-medium text-[#171719] group-hover:text-[#1E3BB8] inline-flex items-center gap-1">
                    Download PDF
                    <Download className="w-3 h-3 opacity-75" />
                  </span>
                </a>
              </div>

              <div className="mt-3 pt-3 border-t border-[#E6E1D6] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="rounded-md bg-white p-1.5 border border-[#E5DFD3]">
                    <QRCodeSVG
                      value={whatsappHref}
                      size={46}
                      bgColor="#FFFFFF"
                      fgColor="#171719"
                      level="M"
                    />
                  </div>
                  <div>
                    <p className="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#868279]">
                      QR Code
                    </p>
                    <p className="font-editorial italic text-sm text-[#171719]">
                      Scan to connect
                    </p>
                  </div>
                </div>

                {variant === 'portrait' && (
                  <button
                    type="button"
                    onClick={() => setFlipped(false)}
                    className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#1E3BB8] hover:underline cursor-pointer"
                  >
                    Photo ↺
                  </button>
                )}
              </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};
