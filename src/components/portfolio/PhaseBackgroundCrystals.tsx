import { useId, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export type CrystalPhaseVariant = "proyek" | "tentang" | "pengalaman" | "kontak";

type FloatingCrystalSpec = {
  id: string;
  shape: "tall" | "shard" | "cluster";
  left?: string;
  right?: string;
  top: string;
  size: number;
  baseRotate: number;
  opacity: number;
  parallaxY: number;
  parallaxRot: number;
  floatDuration: string;
  floatDelay: string;
  hideOnCompact?: boolean;
};

type PhaseBubbleSpec = {
  id: string;
  left?: string;
  right?: string;
  top: string;
  size: number;
  ring: boolean;
  color: string;
  duration: string;
  delay: string;
};

const phaseCrystals: Record<CrystalPhaseVariant, readonly FloatingCrystalSpec[]> = {
  proyek: [
    {
      id: "pr-c1",
      shape: "tall",
      left: "3%",
      top: "14%",
      size: 54,
      baseRotate: -16,
      opacity: 0.42,
      parallaxY: -48,
      parallaxRot: 10,
      floatDuration: "6.4s",
      floatDelay: "-1.2s",
    },
    {
      id: "pr-c2",
      shape: "shard",
      right: "4%",
      top: "26%",
      size: 42,
      baseRotate: 18,
      opacity: 0.38,
      parallaxY: 54,
      parallaxRot: -12,
      floatDuration: "7.2s",
      floatDelay: "-3.4s",
    },
    {
      id: "pr-c3",
      shape: "cluster",
      left: "5%",
      top: "74%",
      size: 58,
      baseRotate: 12,
      opacity: 0.36,
      parallaxY: -40,
      parallaxRot: -8,
      floatDuration: "7.8s",
      floatDelay: "-2.1s",
      hideOnCompact: true,
    },
    {
      id: "pr-c4",
      shape: "shard",
      right: "6%",
      top: "82%",
      size: 36,
      baseRotate: -22,
      opacity: 0.34,
      parallaxY: 36,
      parallaxRot: 14,
      floatDuration: "5.9s",
      floatDelay: "-4.1s",
    },
  ],
  tentang: [
    {
      id: "tn-c1",
      shape: "cluster",
      right: "4%",
      top: "12%",
      size: 56,
      baseRotate: 14,
      opacity: 0.4,
      parallaxY: -52,
      parallaxRot: -10,
      floatDuration: "6.8s",
      floatDelay: "-0.9s",
    },
    {
      id: "tn-c2",
      shape: "tall",
      left: "4%",
      top: "38%",
      size: 46,
      baseRotate: -20,
      opacity: 0.38,
      parallaxY: 46,
      parallaxRot: 12,
      floatDuration: "7.5s",
      floatDelay: "-2.8s",
    },
    {
      id: "tn-c3",
      shape: "shard",
      right: "7%",
      top: "68%",
      size: 38,
      baseRotate: -12,
      opacity: 0.36,
      parallaxY: -44,
      parallaxRot: 9,
      floatDuration: "6.1s",
      floatDelay: "-3.9s",
      hideOnCompact: true,
    },
    {
      id: "tn-c4",
      shape: "tall",
      left: "6%",
      top: "84%",
      size: 34,
      baseRotate: 24,
      opacity: 0.34,
      parallaxY: 34,
      parallaxRot: -14,
      floatDuration: "5.8s",
      floatDelay: "-1.7s",
    },
  ],
  pengalaman: [
    {
      id: "pg-c1",
      shape: "tall",
      left: "8%",
      top: "18%",
      size: 52,
      baseRotate: -14,
      opacity: 0.42,
      parallaxY: -46,
      parallaxRot: 11,
      floatDuration: "6.6s",
      floatDelay: "-1.5s",
    },
    {
      id: "pg-c2",
      shape: "cluster",
      right: "8%",
      top: "44%",
      size: 60,
      baseRotate: 16,
      opacity: 0.4,
      parallaxY: 50,
      parallaxRot: -10,
      floatDuration: "7.4s",
      floatDelay: "-3.1s",
    },
    {
      id: "pg-c3",
      shape: "shard",
      left: "12%",
      top: "78%",
      size: 40,
      baseRotate: 20,
      opacity: 0.36,
      parallaxY: -36,
      parallaxRot: -12,
      floatDuration: "6.2s",
      floatDelay: "-2.4s",
    },
  ],
  kontak: [
    {
      id: "kt-c1",
      shape: "shard",
      left: "4%",
      top: "14%",
      size: 44,
      baseRotate: -18,
      opacity: 0.38,
      parallaxY: -38,
      parallaxRot: 9,
      floatDuration: "6.5s",
      floatDelay: "-1.1s",
    },
    {
      id: "kt-c2",
      shape: "tall",
      right: "4%",
      top: "24%",
      size: 54,
      baseRotate: 15,
      opacity: 0.42,
      parallaxY: 44,
      parallaxRot: -11,
      floatDuration: "7.3s",
      floatDelay: "-2.9s",
    },
    {
      id: "kt-c3",
      shape: "cluster",
      left: "7%",
      top: "74%",
      size: 56,
      baseRotate: 10,
      opacity: 0.38,
      parallaxY: -34,
      parallaxRot: -8,
      floatDuration: "7.9s",
      floatDelay: "-4.0s",
    },
    {
      id: "kt-c4",
      shape: "shard",
      right: "10%",
      top: "82%",
      size: 38,
      baseRotate: -22,
      opacity: 0.36,
      parallaxY: 30,
      parallaxRot: 12,
      floatDuration: "6.0s",
      floatDelay: "-1.8s",
      hideOnCompact: true,
    },
  ],
};

const phaseBubbles: Record<CrystalPhaseVariant, readonly PhaseBubbleSpec[]> = {
  proyek: [
    {
      id: "pb-1",
      left: "7%",
      top: "22%",
      size: 5,
      ring: true,
      color: "#9E98DC",
      duration: "6.5s",
      delay: "-1.0s",
    },
    {
      id: "pb-2",
      right: "8%",
      top: "36%",
      size: 6,
      ring: false,
      color: "#C592C9",
      duration: "7.4s",
      delay: "-2.6s",
    },
    {
      id: "pb-3",
      left: "10%",
      top: "58%",
      size: 4.5,
      ring: false,
      color: "#7F98E6",
      duration: "6.1s",
      delay: "-3.8s",
    },
    {
      id: "pb-4",
      right: "5%",
      top: "68%",
      size: 7,
      ring: true,
      color: "#C592C9",
      duration: "8.0s",
      delay: "-0.7s",
    },
    {
      id: "pb-5",
      left: "4%",
      top: "86%",
      size: 5,
      ring: true,
      color: "#7F98E6",
      duration: "6.9s",
      delay: "-4.2s",
    },
    {
      id: "pb-6",
      right: "12%",
      top: "90%",
      size: 4,
      ring: false,
      color: "#9E98DC",
      duration: "5.8s",
      delay: "-1.9s",
    },
  ],
  tentang: [
    {
      id: "tb-1",
      left: "6%",
      top: "18%",
      size: 5.5,
      ring: true,
      color: "#C592C9",
      duration: "6.8s",
      delay: "-1.4s",
    },
    {
      id: "tb-2",
      right: "9%",
      top: "28%",
      size: 4.5,
      ring: false,
      color: "#7F98E6",
      duration: "6.0s",
      delay: "-3.1s",
    },
    {
      id: "tb-3",
      left: "9%",
      top: "54%",
      size: 6.5,
      ring: true,
      color: "#9E98DC",
      duration: "7.7s",
      delay: "-2.0s",
    },
    {
      id: "tb-4",
      right: "6%",
      top: "62%",
      size: 5,
      ring: false,
      color: "#C592C9",
      duration: "6.4s",
      delay: "-4.5s",
    },
    {
      id: "tb-5",
      left: "5%",
      top: "82%",
      size: 4,
      ring: false,
      color: "#9E98DC",
      duration: "5.9s",
      delay: "-0.8s",
    },
    {
      id: "tb-6",
      right: "11%",
      top: "88%",
      size: 6,
      ring: true,
      color: "#7F98E6",
      duration: "7.2s",
      delay: "-2.9s",
    },
  ],
  pengalaman: [
    {
      id: "gb-1",
      left: "12%",
      top: "26%",
      size: 6,
      ring: true,
      color: "#9E98DC",
      duration: "6.7s",
      delay: "-1.2s",
    },
    {
      id: "gb-2",
      right: "13%",
      top: "34%",
      size: 4.5,
      ring: false,
      color: "#C592C9",
      duration: "6.1s",
      delay: "-2.8s",
    },
    {
      id: "gb-3",
      left: "9%",
      top: "62%",
      size: 5,
      ring: false,
      color: "#7F98E6",
      duration: "7.0s",
      delay: "-4.1s",
    },
    {
      id: "gb-4",
      right: "10%",
      top: "74%",
      size: 6.5,
      ring: true,
      color: "#C592C9",
      duration: "7.6s",
      delay: "-0.9s",
    },
    {
      id: "gb-5",
      left: "16%",
      top: "88%",
      size: 4.5,
      ring: true,
      color: "#7F98E6",
      duration: "6.3s",
      delay: "-3.4s",
    },
  ],
  kontak: [
    {
      id: "kb-1",
      left: "8%",
      top: "22%",
      size: 5.5,
      ring: true,
      color: "#C592C9",
      duration: "6.5s",
      delay: "-1.6s",
    },
    {
      id: "kb-2",
      right: "9%",
      top: "32%",
      size: 4.5,
      ring: false,
      color: "#9E98DC",
      duration: "5.9s",
      delay: "-3.2s",
    },
    {
      id: "kb-3",
      left: "5%",
      top: "56%",
      size: 6.5,
      ring: true,
      color: "#7F98E6",
      duration: "7.5s",
      delay: "-2.2s",
    },
    {
      id: "kb-4",
      right: "7%",
      top: "66%",
      size: 5,
      ring: false,
      color: "#C592C9",
      duration: "6.8s",
      delay: "-0.6s",
    },
    {
      id: "kb-5",
      left: "12%",
      top: "86%",
      size: 5,
      ring: true,
      color: "#9E98DC",
      duration: "6.2s",
      delay: "-4.0s",
    },
    {
      id: "kb-6",
      right: "14%",
      top: "88%",
      size: 4,
      ring: false,
      color: "#7F98E6",
      duration: "5.7s",
      delay: "-2.5s",
    },
  ],
};

function BackgroundCrystalSvg({
  shape,
  gradId,
  size,
}: {
  shape: FloatingCrystalSpec["shape"];
  gradId: string;
  size: number;
}) {
  if (shape === "cluster") {
    return (
      <svg
        viewBox="0 0 84 96"
        style={{ width: `${size}px`, height: `${Math.round(size * 1.14)}px` }}
        className="overflow-visible"
      >
        <defs>
          <linearGradient id={`${gradId}-a`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EFE1FF" />
            <stop offset="52%" stopColor="#B89AE6" />
            <stop offset="100%" stopColor="#7F98E6" />
          </linearGradient>
          <linearGradient id={`${gradId}-b`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DFC0F8" />
            <stop offset="100%" stopColor="#6D63BD" />
          </linearGradient>
        </defs>
        {/* Main crystal */}
        <polygon points="44,8 60,40 44,88 28,40" fill={`url(#${gradId}-a)`} />
        <polygon points="44,8 60,40 44,88" fill={`url(#${gradId}-b)`} opacity="0.58" />
        {/* Secondary flanking shard */}
        <polygon points="22,30 32,52 20,82 10,56" fill={`url(#${gradId}-b)`} opacity="0.72" />
        {/* Tiny accent shard */}
        <polygon points="64,34 74,52 64,76 54,54" fill={`url(#${gradId}-a)`} opacity="0.65" />
        <path
          d="M44 8 L44 88 M28 40 L60 40"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="1.1"
        />
      </svg>
    );
  }

  if (shape === "shard") {
    return (
      <svg
        viewBox="0 0 56 84"
        style={{ width: `${size}px`, height: `${Math.round(size * 1.5)}px` }}
        className="overflow-visible"
      >
        <defs>
          <linearGradient id={`${gradId}-s`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3E6FF" />
            <stop offset="50%" stopColor="#C592C9" />
            <stop offset="100%" stopColor="#7F98E6" />
          </linearGradient>
        </defs>
        <polygon points="28,6 44,34 28,78 12,34" fill={`url(#${gradId}-s)`} />
        <polygon points="28,6 44,34 28,78" fill="#4F4698" opacity="0.22" />
        <path
          d="M28 6 L28 78 M12 34 L44 34"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.6"
          strokeWidth="1.1"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 96"
      style={{ width: `${size}px`, height: `${Math.round(size * 1.5)}px` }}
      className="overflow-visible"
    >
      <defs>
        <linearGradient id={`${gradId}-t1`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5EBFF" />
          <stop offset="50%" stopColor="#B89AE6" />
          <stop offset="100%" stopColor="#7F98E6" />
        </linearGradient>
        <linearGradient id={`${gradId}-t2`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#9E98DC" />
          <stop offset="100%" stopColor="#4F4698" />
        </linearGradient>
      </defs>
      <polygon points="32,6 14,38 24,42" fill={`url(#${gradId}-t1)`} />
      <polygon points="32,6 24,42 40,42" fill={`url(#${gradId}-t1)`} opacity="0.88" />
      <polygon points="32,6 40,42 50,38" fill={`url(#${gradId}-t2)`} opacity="0.72" />
      <polygon points="14,38 24,42 32,90" fill={`url(#${gradId}-t1)`} opacity="0.78" />
      <polygon points="24,42 40,42 32,90" fill={`url(#${gradId}-t2)`} opacity="0.82" />
      <polygon points="40,42 50,38 32,90" fill="#4F4698" opacity="0.58" />
      <path
        d="M32 6 L24 42 L32 90 M32 6 L40 42 L32 90 M14 38 L24 42 L40 42 L50 38"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
    </svg>
  );
}

// Per-phase translucent background crystals and tiny bubbles floating gently behind section content (z-[2]).
export function PhaseBackgroundCrystals({ variant }: { variant: CrystalPhaseVariant }) {
  const uid = useId().replace(/:/g, "");
  const layerRef = useRef<HTMLDivElement>(null);
  const crystals = phaseCrystals[variant];
  const bubbles = phaseBubbles[variant];

  useGSAP(
    () => {
      const layerEl = layerRef.current;
      if (typeof window === "undefined" || !layerEl) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const sectionEl = layerEl.closest("section") ?? layerEl;
      const nodes = layerEl.querySelectorAll<HTMLElement>("[data-phase-crystal]");

      nodes.forEach((node) => {
        const yDelta = Number(node.dataset["py"] ?? 30);
        const rotDelta = Number(node.dataset["prot"] ?? 8);
        const baseRot = Number(node.dataset["brot"] ?? 0);

        gsap.fromTo(
          node,
          { y: -yDelta * 0.45, rotation: baseRot - rotDelta * 0.4 },
          {
            y: yDelta * 0.55,
            rotation: baseRot + rotDelta * 0.6,
            ease: "none",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.0,
            },
          },
        );
      });
    },
    { scope: layerRef },
  );

  return (
    <div
      ref={layerRef}
      data-phase-crystals={variant}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden select-none"
    >
      {/* Floating translucent underwater crystals for this chapter */}
      {crystals.map((c, idx) => (
        <div
          key={c.id}
          data-phase-crystal
          data-py={c.parallaxY}
          data-prot={c.parallaxRot}
          data-brot={c.baseRotate}
          className={`absolute ${c.hideOnCompact ? "hidden md:block" : ""}`}
          style={{
            top: c.top,
            ...(c.left ? { left: c.left } : {}),
            ...(c.right ? { right: c.right } : {}),
            opacity: c.opacity,
          }}
        >
          <div
            className={idx % 2 === 0 ? "crystal-bg-float" : "crystal-bg-float-alt"}
            style={{
              animationDuration: c.floatDuration,
              animationDelay: c.floatDelay,
            }}
          >
            <BackgroundCrystalSvg shape={c.shape} gradId={`${uid}-${c.id}`} size={c.size} />
          </div>
        </div>
      ))}

      {/* Delicate underwater micro-bubbles drifting through this phase */}
      {bubbles.map((b) => (
        <span
          key={b.id}
          data-phase-bubble-dot
          className="water-bubble-dot absolute rounded-full"
          style={{
            top: b.top,
            ...(b.left ? { left: b.left } : {}),
            ...(b.right ? { right: b.right } : {}),
            width: `${b.size}px`,
            height: `${b.size}px`,
            animationDuration: b.duration,
            animationDelay: b.delay,
            ...(b.ring
              ? {
                  border: `1.2px solid ${b.color}`,
                  backgroundColor: "rgba(255, 255, 255, 0.52)",
                }
              : {
                  backgroundColor: b.color,
                  opacity: 0.48,
                }),
          }}
        />
      ))}
    </div>
  );
}
