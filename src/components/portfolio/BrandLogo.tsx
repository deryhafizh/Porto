import { useId } from "react";

type BrandLogoProps = {
  size?: number;
  className?: string;
};

// Signature DH Crystal Cat vector emblem fusing the faceted amethyst crystal crest,
// pointed pastel cat ears, curled cat tail flourish, and bespoke editorial DH monogram.
export function BrandLogo({ size = 36, className = "" }: BrandLogoProps) {
  const uid = useId().replace(/:/g, "");

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      data-brand-logo
      className={`shrink-0 overflow-visible ${className}`}
    >
      <defs>
        <linearGradient id={`dh-core-${uid}`} x1="18%" y1="10%" x2="82%" y2="92%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="56%" stopColor="#F4EDFC" />
          <stop offset="100%" stopColor="#E1DEFA" />
        </linearGradient>
        <linearGradient id={`dh-ear-l-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DFB4E4" />
          <stop offset="100%" stopColor="#9E98DC" />
        </linearGradient>
        <linearGradient id={`dh-ear-r-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A99FE4" />
          <stop offset="100%" stopColor="#7F98E6" />
        </linearGradient>
        <linearGradient id={`dh-facet-l-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DFC0F8" />
          <stop offset="100%" stopColor="#8F88DC" />
        </linearGradient>
        <linearGradient id={`dh-facet-r-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A6A0E6" />
          <stop offset="100%" stopColor="#5D55B2" />
        </linearGradient>
        <linearGradient id={`dh-tail-${uid}`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C592C9" />
          <stop offset="55%" stopColor="#9E98DC" />
          <stop offset="100%" stopColor="#7F98E6" />
        </linearGradient>
      </defs>

      {/* Playful curved pastel cat tail wrapping the lower-right crystal edge */}
      <path
        d="M46.5 49.5 C56.5 49.5 61 42.5 57.5 35.5 C55.8 32.2 52.5 33.8 53.6 36.8"
        fill="none"
        stroke="#4F4698"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />
      <path
        d="M46.5 49.5 C56.5 49.5 61 42.5 57.5 35.5 C55.8 32.2 52.5 33.8 53.6 36.8"
        fill="none"
        stroke={`url(#dh-tail-${uid})`}
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      {/* Outer crystal-cat shield base fill */}
      <polygon
        points="14,7 25,16 32,13 39,16 50,7 55,24 52,41 32,58 12,41 9,24"
        fill={`url(#dh-core-${uid})`}
      />

      {/* Inner pastel cat ear facets */}
      <polygon points="15.5,11.5 12.2,22 22.8,17.4" fill={`url(#dh-ear-l-${uid})`} opacity="0.92" />
      <polygon points="48.5,11.5 51.8,22 41.2,17.4" fill={`url(#dh-ear-r-${uid})`} opacity="0.92" />

      {/* Top crystal crown highlight facet */}
      <polygon points="25,16 32,13 39,16 32,21.5" fill="#FFFFFF" opacity="0.85" />

      {/* Side and lower amethyst crystal bevel facets framing the bright center */}
      <polygon
        points="9,24 15.2,26 17.4,40.2 12,41"
        fill={`url(#dh-facet-l-${uid})`}
        opacity="0.72"
      />
      <polygon
        points="55,24 48.8,26 46.6,40.2 52,41"
        fill={`url(#dh-facet-r-${uid})`}
        opacity="0.72"
      />
      <polygon points="12,41 17.4,40.2 32,58" fill={`url(#dh-facet-l-${uid})`} opacity="0.86" />
      <polygon points="52,41 46.6,40.2 32,58" fill={`url(#dh-facet-r-${uid})`} opacity="0.92" />
      <polygon points="17.4,40.2 46.6,40.2 32,58" fill={`url(#dh-ear-l-${uid})`} opacity="0.34" />

      {/* Crisp inner specular crystal ridges */}
      <path
        d="M9 24 L15.2 26 L17.4 40.2 L32 58 M55 24 L48.8 26 L46.6 40.2 L32 58 M17.4 40.2 L46.6 40.2"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.75"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Outer crisp amethyst crest outline */}
      <polygon
        points="14,7 25,16 32,13 39,16 50,7 55,24 52,41 32,58 12,41 9,24"
        fill="none"
        stroke="#4F4698"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />

      {/* Bespoke editorial vector DH monogram (high contrast, font-independent) */}
      <g fill="#1E293B">
        {/* Letter D */}
        <path
          fillRule="evenodd"
          d="M17.8 24.4 H24.0 C28.8 24.4 31.4 27.5 31.4 32.1 C31.4 36.7 28.8 39.8 24.0 39.8 H17.8 V38.3 H19.3 V25.9 H17.8 Z M22.2 26.1 V38.1 H23.9 C27.0 38.1 28.5 35.8 28.5 32.1 C28.5 28.4 27.0 26.1 23.9 26.1 Z"
        />
        {/* Letter H */}
        <path d="M33.2 24.4 H38.8 V25.9 H37.3 V31.2 H42.5 V25.9 H41.0 V24.4 H46.6 V25.9 H45.2 V38.3 H46.6 V39.8 H41.0 V38.3 H42.5 V32.9 H37.3 V38.3 H38.8 V39.8 H33.2 V38.3 H34.6 V25.9 H33.2 Z" />
      </g>

      {/* Miniature amethyst collar gem accent below DH */}
      <polygon points="32,43.8 34.4,46.8 32,49.8 29.6,46.8" fill="#4F4698" />
      <polygon points="32,44.7 33.4,46.5 32,47.6 30.6,46.5" fill="#E9D5FF" opacity="0.85" />

      {/* Tiny 4-point starlight crystal glint near top-left ear */}
      <path
        d="M7.5 11.2 L8.4 13.6 L10.8 14.5 L8.4 15.4 L7.5 17.8 L6.6 15.4 L4.2 14.5 L6.6 13.6 Z"
        fill="#9E98DC"
      />
    </svg>
  );
}
