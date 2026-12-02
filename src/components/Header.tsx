import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Wordmark } from './Wordmark';

export type RoutePath =
  | '/'
  | '/work'
  | '/about'
  | '/contact'
  | `/work/${string}`;

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  variant?: 'overlay' | 'solid';
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
  variant = 'solid',
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isOverlay = variant === 'overlay';
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!isOverlay) return;

    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOverlay]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const useOverlayColors = isOverlay && !isScrolled;

  const navItems = [
    { label: 'Work', path: '/work' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header
        className={
          isOverlay
            ? `fixed inset-x-0 top-0 z-30 border-b backdrop-blur-sm transition-colors duration-300 ${
                isScrolled
                  ? 'border-[#D8CCBE]/70 bg-[#F3EAE0]/95 shadow-sm'
                  : 'border-transparent bg-transparent'
              }`
            : 'sticky top-0 z-30 border-b border-[#D8CCBE]/70 bg-[#F3EAE0]/95 backdrop-blur-sm transition-colors duration-300'
        }
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-3 sm:px-10 lg:px-16 lg:py-4">
          <a
            href="#/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D] rounded-sm"
            aria-label="SAFAE Interior Design Home"
          >
            <Wordmark variant={useOverlayColors ? 'light' : 'dark'} size="header" />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-9"
          >
            {navItems.map((item) => {
              const isActive =
                currentPath === item.path ||
                (item.path === '/work' && currentPath.startsWith('/work/'));

              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`relative py-1 text-[13px] font-normal tracking-[0.03em] whitespace-nowrap shrink-0 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D] rounded-sm ${
                    useOverlayColors
                      ? 'text-white/90 hover:text-white'
                      : 'text-[#171512]/80 hover:text-[#171512]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-px ${
                        useOverlayColors ? 'bg-white' : 'bg-[#171512]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={`md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D] ${
              useOverlayColors
                ? 'text-white hover:text-white/80'
                : 'text-[#171512] hover:text-[#625A50]'
            }`}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-5 w-5 stroke-[1.5]" />
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#17120E] text-[#F3EAE0] flex flex-col justify-between px-6 py-6 sm:px-10"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex items-center justify-between">
            <a
              href="#/"
              onClick={(e) => handleLinkClick(e, '/')}
              aria-label="SAFAE Interior Design Home"
            >
              <Wordmark variant="light" size="header" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 text-[#F3EAE0] hover:text-[#B69A7D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D]"
              aria-label="Close navigation menu"
            >
              <X className="h-6 w-6 stroke-[1.5]" />
            </button>
          </div>

          <nav className="flex flex-col gap-6 my-auto">
            {[
              { label: 'Home', path: '/' },
              ...navItems,
            ].map((item) => (
              <a
                key={item.path}
                href={`#${item.path}`}
                onClick={(e) => handleLinkClick(e, item.path)}
                className="text-3xl font-light tracking-[-0.01em] text-[#F3EAE0] hover:text-[#B69A7D] transition-colors py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-white/15 pt-6 flex flex-col gap-2 text-xs tracking-[0.06em] text-[#D8CCBE]">
            <a
              href="mailto:SAFAE@SAFAEINTERIORDESIGN.COM"
              className="hover:text-white transition-colors"
            >
              SAFAE@SAFAEINTERIORDESIGN.COM
            </a>
            <a
              href="tel:9173062882"
              className="hover:text-white transition-colors tabular-nums"
            >
              917-306-2882
            </a>
          </div>
        </div>
      )}
    </>
  );
};
