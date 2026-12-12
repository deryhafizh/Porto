import { useId, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type WaveDividerProps = {
  variant: "hero" | "footer";
};

// Layered semi-transparent pastel SVG wave divider (orchid -> lavender -> periwinkle)
// with subtle scroll-scrubbed horizontal parallax across its three depth strata.
export function WaveDivider({ variant }: WaveDividerProps) {
  const uid = useId().replace(/:/g, "");
  const wrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (typeof window === "undefined") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const layers = wrapperRef.current?.querySelectorAll<SVGPathElement>("[data-wave-shift]");
      if (!layers?.length) return;

      layers.forEach((layer) => {
        const shift = Number(layer.dataset["waveShift"] || 0);
        gsap.to(layer, {
          x: shift,
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.1,
          },
        });
      });
    },
    { scope: wrapperRef },
  );

  const isHero = variant === "hero";
  const baseFill = isHero ? "#F9F8FD" : "#F3F0FA";

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="relative w-full overflow-hidden leading-none select-none pointer-events-none"
    >
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className={`block w-[108%] -ml-[4%] ${isHero ? "h-20 sm:h-28 md:h-36" : "h-16 sm:h-24 md:h-32"}`}
      >
        <defs>
          <linearGradient id={`wave-grad-1-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C592C9" stopOpacity="0.30" />
            <stop offset="50%" stopColor="#9E98DC" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#7F98E6" stopOpacity="0.32" />
          </linearGradient>
          <linearGradient id={`wave-grad-2-${uid}`} x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#7F98E6" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#9E98DC" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#C592C9" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id={`wave-grad-3-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C592C9" stopOpacity="0.20" />
            <stop offset="52%" stopColor="#9E98DC" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#7F98E6" stopOpacity="0.20" />
          </linearGradient>
        </defs>

        {/* Back layer: wide rolling crest */}
        <path
          data-wave-shift="-24"
          fill={`url(#wave-grad-1-${uid})`}
          d={
            isHero
              ? "M0,68 C220,18 460,118 740,72 C1020,26 1240,94 1440,56 L1440,160 L0,160 Z"
              : "M0,56 C260,110 520,16 820,66 C1080,108 1280,44 1440,72 L1440,160 L0,160 Z"
          }
        />

        {/* Middle layer: counter-flowing semi-transparent wave */}
        <path
          data-wave-shift="22"
          fill={`url(#wave-grad-2-${uid})`}
          d={
            isHero
              ? "M0,96 C280,136 520,44 820,92 C1080,132 1280,68 1440,98 L1440,160 L0,160 Z"
              : "M0,88 C240,42 540,126 860,82 C1120,46 1300,108 1440,86 L1440,160 L0,160 Z"
          }
        />

        {/* Front whisper layer + solid surface handoff */}
        <path
          data-wave-shift="-12"
          fill={`url(#wave-grad-3-${uid})`}
          d="M0,114 C320,82 640,144 980,108 C1180,88 1340,118 1440,108 L1440,160 L0,160 Z"
        />
        <path
          fill={baseFill}
          d="M0,132 C340,102 680,154 1040,124 C1220,110 1350,128 1440,122 L1440,160 L0,160 Z"
        />
      </svg>
    </div>
  );
}
