import React from 'react';

interface CaseviaLogoProps {
  className?: string;
  size?: number;
}

/**
 * Unique geometric legal emblem for Casevia:
 * - Outer architectural shield representing protection, integrity, and counsel
 * - Stylized "C" monogram framing a minimalist central pillar of justice
 * - Balanced scales crossbar with twin diamond fulcrum accents in warm brass gold
 */
export const CaseviaLogo: React.FC<CaseviaLogoProps> = ({
  className = '',
  size = 96,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Casevia Logo"
    >
      <defs>
        <linearGradient
          id="casevia-gold"
          x1="16"
          y1="12"
          x2="104"
          y2="108"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F5DDA0" />
          <stop offset="50%" stopColor="#D4A853" />
          <stop offset="100%" stopColor="#9E7328" />
        </linearGradient>
        <linearGradient
          id="casevia-shield-bg"
          x1="60"
          y1="8"
          x2="60"
          y2="112"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#162038" />
          <stop offset="100%" stopColor="#090E1C" />
        </linearGradient>
        <radialGradient
          id="casevia-inner-glow"
          cx="50%"
          cy="35%"
          r="55%"
        >
          <stop offset="0%" stopColor="#D4A853" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#D4A853" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer Shield */}
      <path
        d="M60 10L100 24V58C100 84.5 82.8 102.6 60 110C37.2 102.6 20 84.5 20 58V24L60 10Z"
        fill="url(#casevia-shield-bg)"
        stroke="url(#casevia-gold)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Subtle Inner Glow */}
      <path
        d="M60 15L94 27V57.5C94 80.6 79.2 96.4 60 103C40.8 96.4 26 80.6 26 57.5V27L60 15Z"
        fill="url(#casevia-inner-glow)"
        stroke="#D4A853"
        strokeOpacity="0.28"
        strokeWidth="1"
      />

      {/* Stylized C Monogram framing the Scales */}
      <path
        d="M78 41.5C73.4 36.8 67.1 34 60 34C46.2 34 35 45.2 35 59C35 72.8 46.2 84 60 84C67.1 84 73.4 81.2 78 76.5"
        stroke="url(#casevia-gold)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Central Justice Pillar */}
      <path
        d="M60 34V84"
        stroke="url(#casevia-gold)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Pillar Base */}
      <path
        d="M49 84H71"
        stroke="url(#casevia-gold)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Pillar Apex Diamond */}
      <path
        d="M60 27L64 31L60 35L56 31L60 27Z"
        fill="url(#casevia-gold)"
      />

      {/* Minimalist Scales Crossbar */}
      <path
        d="M42 49H78"
        stroke="url(#casevia-gold)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Left Scale Pan */}
      <path
        d="M42 49L37 61H47L42 49Z"
        stroke="url(#casevia-gold)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M36.5 61C36.5 64 39 66 42 66C45 66 47.5 64 47.5 61"
        fill="url(#casevia-gold)"
      />
      {/* Right Scale Pan */}
      <path
        d="M78 49L73 61H83L78 49Z"
        stroke="url(#casevia-gold)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M72.5 61C72.5 64 75 66 78 66C81 66 83.5 64 83.5 61"
        fill="url(#casevia-gold)"
      />
    </svg>
  );
};
