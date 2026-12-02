import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PROJECTS } from '../data/siteData';
import { Header } from './Header';
import { EditorialReveal, SectionLabel } from './MotionPrimitives';

interface ProjectDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  slug,
  onNavigate,
}) => {
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? PROJECTS[currentIndex] : PROJECTS[0];
  const prevProject =
    PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null ? null : (idx - 1 + project.gallery.length) % project.gallery.length
    );
  }, [project.gallery.length]);
  const showNext = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null ? null : (idx + 1) % project.gallery.length
    );
  }, [project.gallery.length]);

  useEffect(() => {
    setLightboxIndex(null);
  }, [slug]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <div className="min-h-screen bg-[#F3EAE0] text-[#171512]">
      <Header
        currentPath={`/work/${project.slug}`}
        onNavigate={onNavigate}
        variant="solid"
      />

      <main className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
        <div className="mb-8">
          <a
            href="#/work"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/work');
            }}
            className="inline-flex items-center gap-2 text-[13px] font-normal text-[#625A50] hover:text-[#171512] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>Back to Work</span>
          </a>
        </div>

        <EditorialReveal>
          <SectionLabel label={project.category.toUpperCase()} />

          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-[#D8CCBE] pb-8">
            <h1 className="max-w-[780px] text-[32px] sm:text-[44px] lg:text-[52px] font-light leading-[1.12] tracking-[-0.025em] text-[#171512]">
              {project.title}
            </h1>

            <div className="flex items-center gap-4 text-[13px] font-light text-[#625A50]">
              <span>{project.location}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.gallery.length} Photographs</span>
            </div>
          </div>
        </EditorialReveal>

        {/* Architectural Gallery Grid respecting natural image orientation */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {project.gallery.map((img, idx) => {
            const isFullWidth = !img.isPortrait && (idx === 0 || idx % 3 === 0);
            return (
              <EditorialReveal
                key={img.src}
                delay={Math.min(idx * 0.03, 0.18)}
                className={isFullWidth ? 'md:col-span-2' : 'md:col-span-1'}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group block w-full overflow-hidden rounded-[10px] bg-[#EDE2D5] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D]"
                  aria-label={`View larger image ${idx + 1} of ${project.title}`}
                >
                  <div
                    className={`w-full overflow-hidden ${
                      img.isPortrait
                        ? 'aspect-[3/4]'
                        : isFullWidth
                        ? 'aspect-[16/10]'
                        : 'aspect-[3/2]'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading={idx < 3 ? 'eager' : 'lazy'}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </button>
              </EditorialReveal>
            );
          })}
        </div>

        {/* Previous / Next Project Navigation */}
        <div className="mt-16 pt-10 border-t border-[#D8CCBE] grid grid-cols-1 sm:grid-cols-2 gap-6">
          <a
            href={`#/work/${prevProject.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/work/${prevProject.slug}`);
            }}
            className="group flex flex-col items-start rounded-[10px] bg-[#EDE2D5]/70 p-6 hover:bg-[#EDE2D5] transition-colors"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#625A50]">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
              Previous Project
            </span>
            <span className="mt-2 text-[18px] font-light text-[#171512]">
              {prevProject.title}
            </span>
          </a>

          <a
            href={`#/work/${nextProject.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/work/${nextProject.slug}`);
            }}
            className="group flex flex-col items-start sm:items-end text-left sm:text-right rounded-[10px] bg-[#EDE2D5]/70 p-6 hover:bg-[#EDE2D5] transition-colors"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#625A50]">
              Next Project
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span className="mt-2 text-[18px] font-light text-[#171512]">
              {nextProject.title}
            </span>
          </a>
        </div>
      </main>

      {/* Fullscreen Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17120E]/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} Gallery Viewer`}
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-5 right-5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-3 sm:left-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="relative max-h-[86vh] max-w-[90vw] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={project.gallery[lightboxIndex].src}
              alt={project.gallery[lightboxIndex].alt}
              className="max-h-[80vh] max-w-full rounded-[6px] object-contain"
            />
            <div className="mt-3 flex items-center gap-3 text-[12px] font-light text-[#D8CCBE] tabular-nums">
              <span>{project.title}</span>
              <span aria-hidden="true">·</span>
              <span>
                {lightboxIndex + 1} / {project.gallery.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-3 sm:right-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
};
