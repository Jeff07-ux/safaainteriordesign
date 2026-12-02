import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, Project } from '../data/siteData';
import { Header } from './Header';
import { EditorialReveal, SectionLabel } from './MotionPrimitives';

interface WorkPageProps {
  onNavigate: (path: string) => void;
}

type CategoryFilter = 'All' | Project['category'];

export const WorkPage: React.FC<WorkPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<CategoryFilter>('All');

  const categories: CategoryFilter[] = [
    'All',
    'Residential',
    'Lobby & Amenity',
    'Outdoor & Terrace',
  ];

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen bg-[#F3EAE0] text-[#171512]">
      <Header currentPath="/work" onNavigate={onNavigate} variant="solid" />

      <main className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <EditorialReveal>
          <SectionLabel label="PORTFOLIO" />

          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-[36px] sm:text-[48px] lg:text-[56px] font-light leading-[1.1] tracking-[-0.025em] text-[#171512]">
                Selected Works
              </h1>
              <p className="mt-4 max-w-[540px] text-[14px] sm:text-[15px] font-light leading-[1.7] text-[#625A50]">
                Residential apartments, prewar renovations, penthouses, and amenity spaces across New York City and Brooklyn.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {categories.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={`px-4 py-2 text-[12.5px] font-normal tracking-[0.02em] rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D] ${
                      active
                        ? 'bg-[#171512] text-[#F3EAE0]'
                        : 'bg-[#EDE2D5] text-[#625A50] hover:text-[#171512] hover:bg-[#E4D6C5]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </EditorialReveal>

        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <EditorialReveal key={project.slug} delay={Math.min(index * 0.04, 0.24)}>
              <a
                href={`#/work/${project.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/work/${project.slug}`);
                }}
                className="group relative block aspect-[1/0.88] w-full overflow-hidden rounded-[10px] bg-[#EDE2D5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D]"
              >
                <img
                  src={project.workThumbnail}
                  alt={project.title}
                  loading={index < 6 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                <div
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <p className="text-[11px] font-normal tracking-[0.12em] uppercase text-white/75 mb-1">
                      {project.location}
                    </p>
                    <h2 className="text-[16px] sm:text-[17px] font-normal leading-snug tracking-[-0.01em] text-white">
                      {project.title}
                    </h2>
                  </div>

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

        <div className="mt-16 pt-8 border-t border-[#D8CCBE] flex items-center justify-between">
          <span className="text-[13px] font-light text-[#625A50]">
            {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
          </span>
          <a
            href="#/about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/about');
            }}
            className="group inline-flex items-center gap-3 text-[13px] font-normal text-[#171512] hover:text-[#625A50] transition-colors"
          >
            <span>About the Studio</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </main>
    </div>
  );
};
