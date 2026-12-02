import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/siteData';
import { Header } from './Header';
import { EditorialReveal, SectionLabel } from './MotionPrimitives';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#F3EAE0] text-[#171512]">
      <Header currentPath="/about" onNavigate={onNavigate} variant="solid" />

      <main className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <EditorialReveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            {/* Left Portrait Column */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[10px] bg-[#EDE2D5] aspect-[2/3] max-w-[520px]">
                <img
                  src={ABOUT_CONTENT.portrait}
                  alt={ABOUT_CONTENT.portraitAlt}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Right Biography & Studio Story Column */}
            <div className="lg:col-span-7 lg:pt-2">
              <SectionLabel label="THE STUDIO" />

              <h1 className="mt-5 text-[36px] sm:text-[46px] lg:text-[54px] font-light leading-[1.1] tracking-[-0.025em] text-[#171512]">
                {ABOUT_CONTENT.heading}
              </h1>

              <p className="mt-8 text-[18px] sm:text-[21px] font-light leading-[1.55] tracking-[-0.01em] text-[#171512]">
                {ABOUT_CONTENT.lead}
              </p>

              <div className="mt-8 space-y-6 text-[15px] sm:text-[15.5px] font-light leading-[1.8] text-[#625A50]">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-[#D8CCBE] flex flex-wrap items-center justify-between gap-6">
                <a
                  href="#/work"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/work');
                  }}
                  className="group inline-flex items-center gap-3 text-[13px] font-normal text-[#625A50] hover:text-accent transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-300 group-hover:-translate-x-1" />
                  <span>Explore Our Work</span>
                </a>

                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="group inline-flex items-center gap-3 rounded-full border border-accent px-6 py-2.5 text-[13px] font-normal text-accent hover:bg-accent hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>Let’s Work Together</span>
                  <ArrowRight className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </main>
    </div>
  );
};
