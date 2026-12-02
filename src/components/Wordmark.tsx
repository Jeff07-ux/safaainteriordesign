import React from 'react';

interface WordmarkProps {
  variant?: 'light' | 'dark';
  size?: 'header' | 'footer';
  className?: string;
}

export const Wordmark: React.FC<WordmarkProps> = ({
  variant = 'light',
  size = 'header',
  className = '',
}) => {
  const colorClass = variant === 'light' ? 'text-[#F3EAE0]' : 'text-[#171512]';

  if (size === 'footer') {
    return (
      <div
        className={`inline-flex flex-col items-center select-none whitespace-nowrap ${colorClass} ${className}`}
        aria-label="SAFAE Interior Design"
      >
        <span
          className="font-light uppercase leading-[0.88] tracking-[0.06em]"
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: 'clamp(2.75rem, 4.5vw, 4.25rem)',
          }}
        >
          SAFAE
        </span>
        <span
          className="mt-2 uppercase font-light tracking-[0.34em] pl-[0.34em]"
          style={{
            fontFamily: '"Manrope", sans-serif',
            fontSize: 'clamp(0.68rem, 0.9vw, 0.85rem)',
          }}
        >
          INTERIOR DESIGN
        </span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex flex-col items-center select-none whitespace-nowrap ${colorClass} ${className}`}
      aria-label="SAFAE Interior Design"
    >
      <span
        className="font-light uppercase leading-[0.88] tracking-[0.06em] text-[26px] sm:text-[30px]"
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
        }}
      >
        SAFAE
      </span>
      <span
        className="mt-1 uppercase font-light tracking-[0.3em] pl-[0.3em] text-[7.5px] sm:text-[8.5px]"
        style={{
          fontFamily: '"Manrope", sans-serif',
        }}
      >
        INTERIOR DESIGN
      </span>
    </div>
  );
};
