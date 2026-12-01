import React, { useState } from 'react';
import { ArrowUpRight, Code, Megaphone } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Reveal } from './Reveal';

export const ServicesSection: React.FC = () => {
  const { services } = usePortfolio();
  const [showAllSoftware, setShowAllSoftware] = useState(false);

  const softwareServices = services
    .filter((s) => s.is_active && s.service_group === 'software_development')
    .sort((a, b) => a.sort_order - b.sort_order);

  const digitalMarketingServices = services
    .filter((s) => s.is_active && s.service_group === 'digital_marketing')
    .sort((a, b) => a.sort_order - b.sort_order);

  const visibleSoftware = showAllSoftware ? softwareServices : softwareServices.slice(0, 8);

  const scrollToEnquiryWithService = (serviceTitle: string) => {
    const selectEl = document.getElementById('enquiry-project-type') as HTMLSelectElement | null;
    if (selectEl) {
      selectEl.value = serviceTitle;
      selectEl.dispatchEvent(new Event('change', { bubbles: true }));
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-24 sm:py-32 lg:py-20 border-t border-[#E5DFD3] bg-[#FAF8F3]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E4DFD3]">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#7A756C]">
                Client Solutions · Custom Quotations
              </p>
              <h2
                id="services-heading"
                className="mt-2 font-editorial text-4xl sm:text-5xl leading-[1.08] tracking-[-0.015em] text-[#171719]"
              >
                Services tailored to <span className="italic text-[#1E3BB8]">your project scope.</span>
              </h2>
            </div>

            <div className="rounded-xl border border-[#DFD9CC] bg-[#F7F4EE] px-4 py-3 max-w-md">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#1E3BB8]">
                Quotation Policy
              </p>
              <p className="mt-1 text-xs text-[#4C4943] leading-relaxed">
                Every project is scoped individually. Rather than one-size-fits-all fixed price tags,
                you receive a clear custom quotation aligned with your requirements and timeline.
              </p>
            </div>
          </div>
        </Reveal>

        {/* PART 1: CORE SOFTWARE DEVELOPMENT SERVICES */}
        <div className="mt-12">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-6">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1E3BB8]/10 text-[#1E3BB8]">
                <Code className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#171719]">
                  Core Software Engineering &amp; Web Development Services
                </h3>
                <p className="text-xs text-[#6E6A61]">
                  Primary engineering offerings ({softwareServices.length} specialized capabilities)
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleSoftware.map((srv, idx) => (
              <Reveal key={srv.id} delay={(idx % 4) * 0.05}>
                <div className="group h-full rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6 flex flex-col justify-between hover:border-[#1E3BB8] hover:shadow-md transition-all">
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#868279]">
                      {String(srv.sort_order).padStart(2, '0')} / Software
                    </span>
                    <h4 className="mt-2.5 font-editorial text-2xl leading-snug text-[#171719] group-hover:text-[#1E3BB8] transition-colors">
                      {srv.title}
                    </h4>
                    <p className="mt-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[#55524C]">
                      {srv.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#ECE7DC]">
                    <ul className="space-y-1 mb-4">
                      {srv.deliverables.slice(0, 3).map((del) => (
                        <li key={del} className="text-[11.5px] text-[#6A665E] truncate">
                          · {del}
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => scrollToEnquiryWithService(srv.title)}
                      className="inline-flex items-center gap-1.5 font-mono-tech text-[10.5px] uppercase tracking-[0.15em] text-[#1E3BB8] font-medium hover:underline cursor-pointer"
                    >
                      <span>Request Quotation</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {softwareServices.length > 8 && (
            <div className="mt-7 text-center">
              <button
                type="button"
                onClick={() => setShowAllSoftware((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-[#CFC8B8] bg-[#FCFBF8] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171719] hover:border-[#1E3BB8] hover:text-[#1E3BB8] transition-colors cursor-pointer"
              >
                {showAllSoftware
                  ? 'Show Compact View'
                  : `View All ${softwareServices.length} Software Services`}
              </button>
            </div>
          )}
        </div>

        {/* PART 2: DISTINCT ADDITIONAL DIGITAL & GROWTH SERVICES */}
        {digitalMarketingServices.length > 0 && (
          <Reveal delay={0.1}>
            <div className="mt-12 lg:mt-10 pt-10 lg:pt-8 border-t border-[#E4DFD3]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#DCE7DD] text-[#223B27]">
                    <Megaphone className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#171719]">
                      Additional Digital Visibility &amp; Marketing Services
                    </h3>
                    <p className="text-xs text-[#6E6A61]">
                      Complementary digital services offered separately from core software engineering
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {digitalMarketingServices.map((srv) => (
                  <div
                    key={srv.id}
                    className="rounded-2xl border border-[#D4DFD5] bg-[#F1F5F1] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
                  >
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#35523B]">
                        Complementary Digital Service
                      </span>
                      <h4 className="mt-1.5 font-editorial text-2xl text-[#172119]">{srv.title}</h4>
                      <p className="mt-2 text-sm text-[#38493C] max-w-lg leading-relaxed">
                        {srv.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToEnquiryWithService(srv.title)}
                      className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#223B27] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#172119] hover:bg-[#172119] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Enquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};
