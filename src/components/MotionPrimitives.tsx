import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const EditorialReveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface SectionLabelProps {
  label: string;
  light?: boolean;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({ label, light = false }) => {
  return (
    <div className="flex items-center gap-4">
      <span
        className={`text-[11px] font-medium uppercase tracking-[0.18em] whitespace-nowrap ${
          light ? 'text-[#D8CCBE]' : 'text-[#625A50]'
        }`}
      >
        {label}
      </span>
      <span
        className={`h-px w-8 ${light ? 'bg-[#B69A7D]/50' : 'bg-[#B69A7D]/60'}`}
        aria-hidden="true"
      />
    </div>
  );
};
