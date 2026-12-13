import { useId } from "react";

type WaveDividerProps = {
  variant: "hero" | "footer";
  layer?: "all" | "back" | "front";
};

// Seamless 3-layer periodic pastel SVG wave (2880px = 2 identical 1440px cycles)
// that flows continuously via GPU translate3d without seams and respects reduced motion.
// Supports splitting into "back" and "front" layers so Hero elements can submerge between waves.
export function WaveDivider({ variant, layer = "all" }: WaveDividerProps) {
  const uid = useId().replace(/:/g, "");
  const isHero = variant === "hero";
  const baseFill = isHero ? "#F9F8FD" : "#F3F0FA";
  const heightClass = isHero ? "h-24 sm:h-32 md:h-40" : "h-20 sm:h-28 md:h-36";
  const showBack = layer === "all" || layer === "back";
  const showFront = layer === "all" || layer === "front";

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none select-none pointer-events-none ${heightClass}`}
    >
      {/* Layer 1: back crest drifting slowly left */}
      {showBack && (
        <div className="wave-breathe absolute inset-0">
          <svg
            viewBox="0 0 2880 160"
            preserveAspectRatio="none"
            className="wave-track-slow block h-full w-[200%]"
          >
            <defs>
              <linearGradient
                id={`w1-${uid}`}
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="2880"
                y2="0"
              >
                <stop offset="0%" stopColor="#C592C9" stopOpacity="0.30" />
                <stop offset="25%" stopColor="#9E98DC" stopOpacity="0.28" />
                <stop offset="50%" stopColor="#7F98E6" stopOpacity="0.32" />
                <stop offset="75%" stopColor="#9E98DC" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#C592C9" stopOpacity="0.30" />
              </linearGradient>
            </defs>
            <path
              fill={`url(#w1-${uid})`}
              d={
                isHero
                  ? "M0,62 C360,14 1080,110 1440,62 C1800,14 2520,110 2880,62 L2880,160 L0,160 Z"
                  : "M0,58 C360,108 1080,10 1440,58 C1800,108 2520,10 2880,58 L2880,160 L0,160 Z"
              }
            />
          </svg>
        </div>
      )}

      {/* Layer 2, Layer 3, and solid surface handoff sit in front of submerged elements */}
      {showFront && (
        <>
          {/* Layer 2: counter-flowing translucent middle crest drifting right */}
          <div className="absolute inset-0">
            <svg
              viewBox="0 0 2880 160"
              preserveAspectRatio="none"
              className="wave-track-mid block h-full w-[200%]"
            >
              <defs>
                <linearGradient
                  id={`w2-${uid}`}
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="0"
                  x2="2880"
                  y2="0"
                >
                  <stop offset="0%" stopColor="#7F98E6" stopOpacity="0.34" />
                  <stop offset="25%" stopColor="#9E98DC" stopOpacity="0.30" />
                  <stop offset="50%" stopColor="#C592C9" stopOpacity="0.28" />
                  <stop offset="75%" stopColor="#9E98DC" stopOpacity="0.30" />
                  <stop offset="100%" stopColor="#7F98E6" stopOpacity="0.34" />
                </linearGradient>
              </defs>
              <path
                fill={`url(#w2-${uid})`}
                d={
                  isHero
                    ? "M0,84 C360,132 1080,36 1440,84 C1800,132 2520,36 2880,84 L2880,160 L0,160 Z"
                    : "M0,82 C360,36 1080,128 1440,82 C1800,36 2520,128 2880,82 L2880,160 L0,160 Z"
                }
              />
            </svg>
          </div>

          {/* Layer 3: front whisper wave drifting faster left */}
          <div className="absolute inset-0">
            <svg
              viewBox="0 0 2880 160"
              preserveAspectRatio="none"
              className="wave-track-fast block h-full w-[200%]"
            >
              <defs>
                <linearGradient
                  id={`w3-${uid}`}
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="0"
                  x2="2880"
                  y2="0"
                >
                  <stop offset="0%" stopColor="#C592C9" stopOpacity="0.22" />
                  <stop offset="25%" stopColor="#9E98DC" stopOpacity="0.24" />
                  <stop offset="50%" stopColor="#7F98E6" stopOpacity="0.24" />
                  <stop offset="75%" stopColor="#9E98DC" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#C592C9" stopOpacity="0.22" />
                </linearGradient>
              </defs>
              <path
                fill={`url(#w3-${uid})`}
                d={
                  isHero
                    ? "M0,104 C360,74 1080,134 1440,104 C1800,74 2520,134 2880,104 L2880,160 L0,160 Z"
                    : "M0,104 C360,74 1080,134 1440,104 C1800,74 2520,134 2880,104 L2880,160 L0,160 Z"
                }
              />
            </svg>
          </div>

          {/* Smooth solid surface handoff into the section below */}
          <svg
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className="absolute inset-0 block h-full w-full"
          >
            <path
              fill={baseFill}
              d="M0,134 C340,108 720,152 1080,126 C1240,114 1360,130 1440,124 L1440,160 L0,160 Z"
            />
          </svg>
        </>
      )}
    </div>
  );
}
