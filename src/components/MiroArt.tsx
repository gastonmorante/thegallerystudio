import React from 'react';
import { motion } from 'framer-motion';

export const MiroLogoMark: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Organic continuous ink contour */}
    <path
      d="M11 34 C11 19, 20 11, 34 14 C39 15, 41 21, 37 26 C31 33, 21 30, 17 37"
      stroke="#111111"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Horizon line & vertical stem */}
    <path d="M9 24 H39" stroke="#111111" strokeWidth="1.1" strokeLinecap="round" opacity="0.55" />
    <path d="M24 9 V39" stroke="#111111" strokeWidth="1.1" strokeLinecap="round" opacity="0.45" />
    {/* Vermilion sun */}
    <circle cx="34" cy="14" r="4.2" fill="#D92B2B" />
    {/* Ultramarine anchor dot */}
    <circle cx="15" cy="33" r="3.4" fill="#1848A0" />
    {/* Ochre satellite */}
    <circle cx="33" cy="34" r="2.6" fill="#F2B705" />
    {/* Minimalist Miró star */}
    <path
      d="M14 14 L18 18 M18 14 L14 18 M16 12.5 V19.5"
      stroke="#111111"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

export const MiroSectionDivider: React.FC<{
  accent?: 'red' | 'blue' | 'yellow';
  className?: string;
}> = ({ accent = 'red', className = '' }) => {
  const fillColor =
    accent === 'red' ? '#D92B2B' : accent === 'blue' ? '#1848A0' : '#F2B705';

  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <motion.svg
        viewBox="0 0 180 24"
        fill="none"
        className="w-36 sm:w-44 h-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <motion.path
          d="M2 12 C 36 3, 62 21, 98 12 C 128 5, 152 17, 176 11"
          stroke="#111111"
          strokeWidth="1.25"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          initial={{ strokeDashoffset: 1 }}
          whileInView={{ strokeDashoffset: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        <circle cx="98" cy="12" r="3.5" fill={fillColor} />
        <circle cx="172" cy="11" r="2" fill="#111111" />
      </motion.svg>
    </div>
  );
};

export const MiroConstellation: React.FC<{
  variant?: 'hero' | 'studio' | 'contact';
  className?: string;
}> = ({ variant = 'hero', className = '' }) => {
  if (variant === 'studio') {
    return (
      <motion.svg
        viewBox="0 0 240 160"
        fill="none"
        className={`pointer-events-none select-none ${className}`}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.path
          d="M20 120 C 55 40, 120 25, 165 75 C 195 108, 220 75, 226 42"
          stroke="#111111"
          strokeWidth="1.2"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          initial={{ strokeDashoffset: 1 }}
          whileInView={{ strokeDashoffset: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        />
        <circle cx="64" cy="54" r="6" fill="#F2B705" />
        <circle cx="174" cy="82" r="8" fill="#1848A0" fillOpacity="0.9" />
        <path
          d="M198 28 L210 40 M210 28 L198 40 M204 24 V44"
          stroke="#D92B2B"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </motion.svg>
    );
  }

  if (variant === 'contact') {
    return (
      <motion.svg
        viewBox="0 0 220 180"
        fill="none"
        className={`pointer-events-none select-none ${className}`}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.path
          d="M24 146 Q 92 18 188 78 T 142 152"
          stroke="#111111"
          strokeWidth="1.2"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          initial={{ strokeDashoffset: 1 }}
          whileInView={{ strokeDashoffset: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
        <circle cx="186" cy="78" r="7" fill="#D92B2B" />
        <circle cx="68" cy="82" r="4.5" fill="#F2B705" />
        <ellipse cx="138" cy="148" rx="9" ry="5" stroke="#1848A0" strokeWidth="1.5" />
      </motion.svg>
    );
  }

  return (
    <motion.svg
      viewBox="0 0 320 220"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.path
        d="M18 170 C 56 84, 134 38, 212 78 C 254 100, 286 68, 304 34"
        stroke="#111111"
        strokeWidth="1.25"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
        initial={{ strokeDashoffset: 1 }}
        animate={{ strokeDashoffset: 0 }}
        transition={{ duration: 1.3, ease: 'easeOut' }}
      />
      <motion.path
        d="M84 196 C 118 134, 194 128, 258 172"
        stroke="#111111"
        strokeWidth="1.1"
        strokeDasharray="4 5"
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ duration: 1.1, delay: 0.3 }}
      />
      <circle cx="212" cy="78" r="9" fill="#D92B2B" />
      <circle cx="96" cy="74" r="5" fill="#1848A0" />
      <circle cx="268" cy="144" r="6" fill="#F2B705" />
      {/* Stylized Miró 6-point star */}
      <path
        d="M52 46 L66 60 M66 46 L52 60 M59 41 V65 M47 53 H71"
        stroke="#111111"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </motion.svg>
  );
};
