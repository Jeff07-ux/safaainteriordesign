import React from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ABOUT_CONTENT, HOME_ASSETS, PROJECTS } from '../data/siteData';
import { Header } from './Header';
import { EditorialReveal, SectionLabel } from './MotionPrimitives';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const featuredProject =
    PROJECTS.find((p) => p.slug === HOME_ASSETS.featuredProjectSlug) || PROJECTS[0];

  const curatedCollection = PROJECTS.slice(0, 6);

  const scrollToSelected = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('selected-projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F3EAE0] text-[#171512]">
      {/* SECTION 01 — HERO */}
      <section className="relative h-[92vh] min-h-[640px] max-h-[1040px] w-full overflow-hidden bg-[#17120E]">
        <img
          src={HOME_ASSETS.heroImage}
          alt={HOME_ASSETS.heroAlt}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Subtle architectural gradient scrims preserving natural tones while ensuring crisp white text contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#17120E]/75 via-[#17120E]/20 to-[#17120E]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#17120E]/55 via-[#17120E]/15 to-transparent"
          aria-hidden="true"
        />

        <Header currentPath="/" onNavigate={onNavigate} variant="overlay" />

        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-12 sm:px-10 sm:pb-16 lg:px-16 lg:pb-20">
          <div className="flex items-end justify-between gap-8">
            <div className="max-w-[720px]">
              <h1
                className="text-[68px] sm:text-[104px] lg:text-[132px] font-light uppercase leading-[0.92] tracking-[0.05em] text-white"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                SAFAE
              </h1>

              <p className="mt-4 sm:mt-5 text-[18px] sm:text-[22px] lg:text-[26px] font-light leading-[1.35] tracking-[-0.01em] text-white/90">
                Interior Architecture for Modern Living
              </p>

              <div className="mt-7 sm:mt-9">
                <a
                  href="#selected-projects"
                  onClick={scrollToSelected}
                  className="group inline-flex items-center gap-4 text-[13px] sm:text-[14px] font-normal tracking-[0.02em] text-white/95 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D] rounded-sm"
                >
                  <span className="whitespace-nowrap">Explore Our Work</span>
                  <span className="relative flex items-center" aria-hidden="true">
                    <span className="h-px w-24 sm:w-36 bg-white/75 group-hover:w-44 group-hover:bg-white transition-all duration-300" />
                    <ArrowRight className="h-3 w-3 -ml-1 text-white/85 group-hover:text-white transition-colors" />
                  </span>
                </a>
              </div>
            </div>

            {/* Subtle scroll indicator in bottom-right corner */}
            <a
              href="#selected-projects"
              onClick={scrollToSelected}
              aria-label="Scroll to selected projects"
              className="hidden sm:inline-flex h-11 w-7 shrink-0 items-center justify-center rounded-full border border-white/55 text-white/85 hover:border-white hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D]"
            >
              <ArrowDown className="h-3.5 w-3.5 stroke-[1.5]" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 02 — FEATURED PROJECTS */}
      <section
        id="selected-projects"
        className="bg-[#F3EAE0] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <EditorialReveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
              {/* Large featured interior photograph on the left */}
              <div className="lg:col-span-8">
                <a
                  href={`#/work/${featuredProject.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/work/${featuredProject.slug}`);
                  }}
                  className="group block overflow-hidden rounded-[10px] bg-[#EDE2D5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D]"
                >
                  <div className="aspect-[16/10.5] w-full overflow-hidden">
                    <img
                      src={HOME_ASSETS.featuredMainImage}
                      alt={HOME_ASSETS.featuredMainAlt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                </a>
              </div>

              {/* Asymmetric text block on the right */}
              <div className="lg:col-span-4 lg:pt-8">
                <SectionLabel label="SELECTED PROJECTS" />

                <h2 className="mt-5 text-[28px] sm:text-[34px] lg:text-[36px] font-light leading-[1.18] tracking-[-0.02em] text-[#171512]">
                  {featuredProject.title}
                </h2>

                <p className="mt-2.5 text-[14px] font-light text-[#625A50]">
                  {featuredProject.location}
                </p>

                <div className="mt-8">
                  <a
                    href={`#/work/${featuredProject.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/work/${featuredProject.slug}`);
                    }}
                    className="group inline-flex items-center gap-3 text-[13px] font-normal tracking-[0.02em] text-[#171512] hover:text-[#625A50] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D] rounded-sm"
                  >
                    <span className="whitespace-nowrap">View Project</span>
                    <ArrowRight className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* Two smaller supporting architectural photographs below */}
            <div className="mt-6 lg:mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
              <a
                href={`#/work/${featuredProject.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/work/${featuredProject.slug}`);
                }}
                className="group block overflow-hidden rounded-[10px] bg-[#EDE2D5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={HOME_ASSETS.featuredSupportingLeft}
                    alt={HOME_ASSETS.featuredSupportingLeftAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              </a>

              <a
                href={`#/work/${featuredProject.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/work/${featuredProject.slug}`);
                }}
                className="group block overflow-hidden rounded-[10px] bg-[#EDE2D5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={HOME_ASSETS.featuredSupportingRight}
                    alt={HOME_ASSETS.featuredSupportingRightAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              </a>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* SECTION 03 — PROJECT COLLECTION */}
      <section className="bg-[#F3EAE0] pt-4 pb-24 sm:pb-28 lg:pb-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <EditorialReveal>
            <SectionLabel label="MODERN SPACES" />

            <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-light leading-[1.12] tracking-[-0.02em] text-[#171512]">
                A Curated Collection
                <br />
                of Timeless Interiors
              </h2>

              <p className="max-w-[390px] text-[13.5px] sm:text-[14px] font-light leading-[1.65] text-[#625A50]">
                Discover a selection of our most refined projects, where architecture,
                elegance, and comfort come together in perfect harmony.
              </p>
            </div>
          </EditorialReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {curatedCollection.map((project, index) => (
              <EditorialReveal key={project.slug} delay={index * 0.05}>
                <a
                  href={`#/work/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/work/${project.slug}`);
                  }}
                  className="group relative block aspect-[1/0.92] w-full overflow-hidden rounded-[10px] bg-[#EDE2D5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D]"
                >
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  <div
                    className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <h3 className="text-[16px] sm:text-[17px] font-normal leading-snug tracking-[-0.01em] text-white">
                      {project.title}
                    </h3>

                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#171512] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" />
                    </span>
                  </div>
                </a>
              </EditorialReveal>
            ))}
          </div>

          {/* Discovery link for all 10 projects in the full portfolio */}
          <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#D8CCBE] pt-6">
            <p className="text-[13px] font-light text-[#625A50]">
              Showing 6 of {PROJECTS.length} architectural & residential works
            </p>
            <a
              href="#/work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work');
              }}
              className="group inline-flex items-center gap-3 text-[13px] font-normal tracking-[0.02em] text-[#171512] hover:text-[#625A50] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D] rounded-sm"
            >
              <span className="whitespace-nowrap">View All {PROJECTS.length} Projects</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 04 — CONTACT / CTA */}
      <section className="relative overflow-hidden bg-[#17120E] text-[#F3EAE0]">
        {/* Right-side interior image blending smoothly into the dark brown-black canvas */}
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[60%] pointer-events-none">
          <div className="relative h-[320px] sm:h-[400px] lg:h-full w-full overflow-hidden">
            <img
              src={HOME_ASSETS.ctaImage}
              alt={HOME_ASSETS.ctaAlt}
              loading="lazy"
              className="h-full w-full object-cover object-center opacity-90"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#17120E] via-transparent to-[#17120E]/40 lg:hidden"
              aria-hidden="true"
            />
            <div
              className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#17120E] via-[#17120E]/55 to-transparent"
              aria-hidden="true"
            />
            <div
              className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#17120E]/70 via-transparent to-[#17120E]/40"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-32">
          <EditorialReveal>
            <div className="max-w-[490px]">
              <h2 className="text-[34px] sm:text-[44px] lg:text-[50px] font-light leading-[1.12] tracking-[-0.02em] text-white">
                Engage with Us in
                <br />
                Conversation.
              </h2>

              <p className="mt-6 text-[13.5px] sm:text-[14px] font-light leading-[1.7] text-[#C4B8AB]">
                {ABOUT_CONTENT.ctaExcerpt}
              </p>

              <div className="mt-9">
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="group inline-flex items-center gap-3 rounded-full border border-white/40 px-6 py-2.5 text-[13px] font-normal tracking-[0.02em] text-white hover:bg-white hover:text-[#17120E] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D]"
                >
                  <span className="whitespace-nowrap">Get in Touch</span>
                  <ArrowRight className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </div>
  );
};
