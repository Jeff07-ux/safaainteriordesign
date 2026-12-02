import React from 'react';
import { Wordmark } from './Wordmark';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#120E0B] text-[#F3EAE0] border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-6 pt-14 pb-10 sm:px-10 lg:px-16 lg:pt-16 lg:pb-12">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div className="grid grid-cols-2 gap-12 sm:gap-20 md:gap-24">
            <div>
              <h3 className="text-[13px] font-medium tracking-[0.04em] text-[#F3EAE0] mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-[13px] font-light text-[#C4B8AB]">
                <li>
                  <a
                    href="#/work"
                    onClick={(e) => handleNav(e, '/work')}
                    className="hover:text-white transition-colors whitespace-nowrap"
                  >
                    Work
                  </a>
                </li>
                <li>
                  <a
                    href="#/about"
                    onClick={(e) => handleNav(e, '/about')}
                    className="hover:text-white transition-colors whitespace-nowrap"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#/contact"
                    onClick={(e) => handleNav(e, '/contact')}
                    className="hover:text-white transition-colors whitespace-nowrap"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-medium tracking-[0.04em] text-[#F3EAE0] mb-4">
                Contact
              </h3>
              <ul className="space-y-2.5 text-[13px] font-light text-[#C4B8AB]">
                <li>
                  <a
                    href="mailto:SAFAE@SAFAEINTERIORDESIGN.COM"
                    className="hover:text-white transition-colors tracking-[0.03em] break-all sm:break-normal"
                  >
                    SAFAE@SAFAEINTERIORDESIGN.COM
                  </a>
                </li>
                <li>
                  <a
                    href="tel:9173062882"
                    className="hover:text-white transition-colors tabular-nums tracking-[0.04em]"
                  >
                    917-306-2882
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:pb-1">
            <a
              href="#/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A7D] rounded-sm"
              aria-label="SAFAE Interior Design Home"
            >
              <Wordmark variant="light" size="footer" />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[12px] font-light text-[#8D8277]">
          <p>© 2025 SAFAE Interior Design. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
