import { useId, useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { WaveDivider } from "./WaveDivider";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type HeroCrystalPlungeProps = {
  depthTypeRef: RefObject<HTMLDivElement | null>;
};

type AmbientBubble = {
  id: string;
  left: string;
  bottom: string;
  size: number;
  ring: boolean;
  color: string;
  duration: string;
  delay: string;
};

type SplashDrop = {
  id: string;
  dx: number;
  peakY: number;
  size: number;
  ring: boolean;
  color: string;
};

type WakeBubble = {
  id: string;
  startX: number;
  driftX: number;
  startY: number;
  riseY: number;
  size: number;
  ring: boolean;
  delay: number;
};

// Delicate translucent bubble dots scattered across the DERY watermark and wave horizon.
const ambientBubbles: readonly AmbientBubble[] = [
  {
    id: "ab-1",
    left: "8%",
    bottom: "24%",
    size: 5,
    ring: false,
    color: "#C592C9",
    duration: "6.4s",
    delay: "-1.2s",
  },
  {
    id: "ab-2",
    left: "13%",
    bottom: "42%",
    size: 7,
    ring: true,
    color: "#9E98DC",
    duration: "7.8s",
    delay: "-3.6s",
  },
  {
    id: "ab-3",
    left: "19%",
    bottom: "18%",
    size: 4,
    ring: false,
    color: "#7F98E6",
    duration: "5.8s",
    delay: "-0.8s",
  },
  {
    id: "ab-4",
    left: "25%",
    bottom: "36%",
    size: 6,
    ring: true,
    color: "#C592C9",
    duration: "8.2s",
    delay: "-5.1s",
  },
  {
    id: "ab-5",
    left: "31%",
    bottom: "22%",
    size: 4.5,
    ring: false,
    color: "#9E98DC",
    duration: "6.1s",
    delay: "-2.4s",
  },
  {
    id: "ab-6",
    left: "37%",
    bottom: "48%",
    size: 5.5,
    ring: true,
    color: "#7F98E6",
    duration: "7.4s",
    delay: "-4.0s",
  },
  {
    id: "ab-7",
    left: "42%",
    bottom: "28%",
    size: 4,
    ring: false,
    color: "#C592C9",
    duration: "5.5s",
    delay: "-1.7s",
  },
  {
    id: "ab-8",
    left: "46%",
    bottom: "16%",
    size: 6.5,
    ring: true,
    color: "#9E98DC",
    duration: "6.9s",
    delay: "-2.9s",
  },
  {
    id: "ab-9",
    left: "54%",
    bottom: "20%",
    size: 5,
    ring: false,
    color: "#7F98E6",
    duration: "6.2s",
    delay: "-0.5s",
  },
  {
    id: "ab-10",
    left: "58%",
    bottom: "44%",
    size: 6.5,
    ring: true,
    color: "#C592C9",
    duration: "7.6s",
    delay: "-4.7s",
  },
  {
    id: "ab-11",
    left: "63%",
    bottom: "26%",
    size: 4,
    ring: false,
    color: "#9E98DC",
    duration: "5.9s",
    delay: "-3.1s",
  },
  {
    id: "ab-12",
    left: "69%",
    bottom: "38%",
    size: 7.5,
    ring: true,
    color: "#7F98E6",
    duration: "8.5s",
    delay: "-1.9s",
  },
  {
    id: "ab-13",
    left: "75%",
    bottom: "18%",
    size: 4.5,
    ring: false,
    color: "#C592C9",
    duration: "6.0s",
    delay: "-4.2s",
  },
  {
    id: "ab-14",
    left: "81%",
    bottom: "34%",
    size: 6,
    ring: true,
    color: "#9E98DC",
    duration: "7.2s",
    delay: "-2.1s",
  },
  {
    id: "ab-15",
    left: "87%",
    bottom: "24%",
    size: 5,
    ring: false,
    color: "#7F98E6",
    duration: "6.6s",
    delay: "-5.3s",
  },
  {
    id: "ab-16",
    left: "92%",
    bottom: "40%",
    size: 6,
    ring: true,
    color: "#C592C9",
    duration: "7.9s",
    delay: "-0.9s",
  },
];

// Entry splash micro-droplets bursting gently when the purple crystal breaks the water crest.
const splashDrops: readonly SplashDrop[] = [
  { id: "sp-1", dx: -56, peakY: -34, size: 5.5, ring: true, color: "#C592C9" },
  { id: "sp-2", dx: -38, peakY: -48, size: 4.5, ring: false, color: "#9E98DC" },
  { id: "sp-3", dx: -20, peakY: -38, size: 6.5, ring: true, color: "#7F98E6" },
  { id: "sp-4", dx: -8, peakY: -24, size: 4, ring: false, color: "#C592C9" },
  { id: "sp-5", dx: 10, peakY: -26, size: 4, ring: false, color: "#9E98DC" },
  { id: "sp-6", dx: 22, peakY: -40, size: 6.5, ring: true, color: "#C592C9" },
  { id: "sp-7", dx: 40, peakY: -46, size: 4.5, ring: false, color: "#7F98E6" },
  { id: "sp-8", dx: 58, peakY: -32, size: 5.5, ring: true, color: "#9E98DC" },
];

// Underwater bubble trail rising behind the sinking crystal inside the lavender waves.
const wakeBubbles: readonly WakeBubble[] = [
  {
    id: "wk-1",
    startX: -16,
    driftX: -24,
    startY: 36,
    riseY: -48,
    size: 6,
    ring: true,
    delay: 0.36,
  },
  { id: "wk-2", startX: 12, driftX: 20, startY: 42, riseY: -54, size: 5, ring: false, delay: 0.4 },
  { id: "wk-3", startX: -6, driftX: -14, startY: 50, riseY: -60, size: 7, ring: true, delay: 0.46 },
  {
    id: "wk-4",
    startX: 18,
    driftX: 28,
    startY: 38,
    riseY: -44,
    size: 4.5,
    ring: false,
    delay: 0.5,
  },
  {
    id: "wk-5",
    startX: -22,
    driftX: -30,
    startY: 46,
    riseY: -42,
    size: 5.5,
    ring: true,
    delay: 0.54,
  },
  { id: "wk-6", startX: 4, driftX: 10, startY: 56, riseY: -62, size: 6.5, ring: true, delay: 0.58 },
];

export function HeroCrystalPlunge({ depthTypeRef }: HeroCrystalPlungeProps) {
  const uid = useId().replace(/:/g, "");
  const stageRef = useRef<HTMLDivElement>(null);
  const crystalTrackRef = useRef<HTMLDivElement>(null);
  const rippleOneRef = useRef<HTMLDivElement>(null);
  const rippleTwoRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const stageEl = stageRef.current;
      const crystalEl = crystalTrackRef.current;
      if (typeof window === "undefined" || !stageEl || !crystalEl) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const heroEl = stageEl.closest("section") ?? stageEl;
      const isCompact = window.innerWidth < 640;
      const entryDrop = isCompact ? 82 : 104;
      const finalDepth = isCompact ? 182 : 232;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl,
          start: "top top+=64",
          end: () => `+=${Math.round(Math.min(560, Math.max(380, heroEl.offsetHeight * 0.68)))}`,
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      });

      // Phase 1: Crystal accelerates smoothly from its hovering perch into the wave crest.
      tl.fromTo(
        crystalEl,
        { y: 0, rotation: 0, scaleX: 1, scaleY: 1, opacity: 1 },
        {
          y: entryDrop,
          rotation: 11,
          scaleX: 0.96,
          scaleY: 1.05,
          opacity: 1,
          duration: 0.36,
          ease: "power1.in",
        },
        0,
      );

      // Phase 2: Water entry impact - concentric elliptical ripples expand along the wave crest.
      if (rippleOneRef.current) {
        tl.fromTo(
          rippleOneRef.current,
          { scaleX: 0.35, scaleY: 0.55, opacity: 0 },
          { scaleX: 1.35, scaleY: 1.05, opacity: 0.92, duration: 0.16, ease: "power2.out" },
          0.26,
        ).to(
          rippleOneRef.current,
          { scaleX: 2.15, scaleY: 1.3, opacity: 0, duration: 0.24, ease: "power1.out" },
          0.42,
        );
      }

      if (rippleTwoRef.current) {
        tl.fromTo(
          rippleTwoRef.current,
          { scaleX: 0.35, scaleY: 0.55, opacity: 0 },
          { scaleX: 1.5, scaleY: 1.1, opacity: 0.72, duration: 0.16, ease: "power2.out" },
          0.32,
        ).to(
          rippleTwoRef.current,
          { scaleX: 2.55, scaleY: 1.42, opacity: 0, duration: 0.26, ease: "power1.out" },
          0.48,
        );
      }

      // Splash micro-bubbles burst gently upward and outward around the entry point.
      const splashNodes = stageEl.querySelectorAll<HTMLElement>("[data-splash-drop]");
      splashNodes.forEach((node) => {
        const dx = Number(node.dataset["dx"] ?? 0);
        const peakY = Number(node.dataset["peaky"] ?? -30);
        tl.fromTo(
          node,
          { x: 0, y: 0, scale: 0.72, opacity: 0 },
          {
            x: dx * 0.65,
            y: peakY,
            scale: 1.18,
            opacity: 0.95,
            duration: 0.16,
            ease: "power2.out",
          },
          0.28,
        ).to(
          node,
          {
            x: dx,
            y: peakY + 18,
            scale: 0.8,
            opacity: 0,
            duration: 0.22,
            ease: "power1.in",
          },
          0.44,
        );
      });

      // Phase 3: Submerged descent behind the front translucent wave layers with water drag.
      tl.to(
        crystalEl,
        {
          y: finalDepth,
          rotation: -4,
          scaleX: 0.9,
          scaleY: 0.9,
          opacity: 0.38,
          duration: 0.64,
          ease: "power2.out",
        },
        0.36,
      );

      // Rising underwater bubble wake floating upward behind the submerged crystal.
      const wakeNodes = stageEl.querySelectorAll<HTMLElement>("[data-wake-bubble]");
      wakeNodes.forEach((node) => {
        const startX = Number(node.dataset["startx"] ?? 0);
        const driftX = Number(node.dataset["driftx"] ?? 0);
        const startY = Number(node.dataset["starty"] ?? 40);
        const riseY = Number(node.dataset["risey"] ?? -48);
        const startAt = Number(node.dataset["delay"] ?? 0.42);
        tl.fromTo(
          node,
          { x: startX, y: startY, scale: 0.75, opacity: 0 },
          {
            x: (startX + driftX) * 0.5,
            y: (startY + riseY) * 0.35,
            scale: 1.1,
            opacity: 0.92,
            duration: 0.16,
            ease: "power1.out",
          },
          startAt,
        ).to(
          node,
          {
            x: driftX,
            y: riseY,
            scale: 0.85,
            opacity: 0,
            duration: 0.28,
            ease: "none",
          },
          startAt + 0.16,
        );
      });
    },
    { scope: stageRef },
  );

  return (
    <div
      ref={stageRef}
      data-hero-water-stage
      aria-hidden="true"
      className="pointer-events-none relative mt-6 h-56 w-full overflow-hidden select-none sm:mt-8 sm:h-64 md:h-72"
    >
      {/* z-0: Depth-occluded giant editorial DERY watermark behind the crystal and waves */}
      <div
        ref={depthTypeRef}
        className="absolute inset-x-0 bottom-6 z-0 flex justify-center overflow-hidden sm:bottom-8 md:bottom-10"
      >
        <span
          className="font-display font-semibold tracking-[0.24em] text-transparent bg-clip-text opacity-[0.17]"
          style={{
            fontSize: "clamp(5.2rem, 18vw, 15rem)",
            lineHeight: 0.9,
            backgroundImage: "var(--gradient-pastel)",
          }}
        >
          DERY
        </span>
      </div>

      {/* z-1: Delicate tiny bubble dots floating across the DERY wave background */}
      <div data-ambient-bubbles className="absolute inset-0 z-[1] overflow-hidden">
        {ambientBubbles.map((bubble) => (
          <span
            key={bubble.id}
            data-ambient-bubble-dot
            className="water-bubble-dot absolute rounded-full"
            style={{
              left: bubble.left,
              bottom: bubble.bottom,
              width: `${bubble.size}px`,
              height: `${bubble.size}px`,
              animationDuration: bubble.duration,
              animationDelay: bubble.delay,
              ...(bubble.ring
                ? {
                    border: `1.25px solid ${bubble.color}`,
                    backgroundColor: "rgba(255, 255, 255, 0.55)",
                  }
                : {
                    backgroundColor: bubble.color,
                    opacity: 0.55,
                  }),
            }}
          />
        ))}
      </div>

      {/* z-2: Back wave crest behind the crystal */}
      <div className="absolute inset-x-0 bottom-0 z-[2]">
        <WaveDivider variant="hero" layer="back" />
      </div>

      {/* z-3: Central sculptural purple crystal that plunges behind the front waves */}
      <div className="absolute inset-x-0 top-1 z-[3] flex justify-center sm:top-2 md:top-3">
        <div ref={crystalTrackRef} data-hero-crystal>
          <div className="crystal-idle-float">
            <svg
              viewBox="0 0 96 136"
              className="h-[82px] w-[58px] overflow-visible sm:h-[96px] sm:w-[68px] md:h-[108px] md:w-[76px]"
            >
              <defs>
                <radialGradient id={`crys-aura-${uid}`} cx="50%" cy="48%" r="50%">
                  <stop offset="0%" stopColor="#C592C9" stopOpacity="0.34" />
                  <stop offset="55%" stopColor="#9E98DC" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#7F98E6" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`crys-top-l-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5EBFF" />
                  <stop offset="100%" stopColor="#D6B4F4" />
                </linearGradient>
                <linearGradient id={`crys-top-c-${uid}`} x1="20%" y1="0%" x2="80%" y2="100%">
                  <stop offset="0%" stopColor="#E1C2F7" />
                  <stop offset="55%" stopColor="#B89AE6" />
                  <stop offset="100%" stopColor="#8E87DC" />
                </linearGradient>
                <linearGradient id={`crys-top-r-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#B8A9EC" />
                  <stop offset="100%" stopColor="#7F98E6" />
                </linearGradient>
                <linearGradient id={`crys-bot-l-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#B99AE6" />
                  <stop offset="100%" stopColor="#6F67C2" />
                </linearGradient>
                <linearGradient id={`crys-bot-c-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#8879D4" />
                  <stop offset="100%" stopColor="#4F4698" />
                </linearGradient>
                <linearGradient id={`crys-bot-r-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6D63BD" />
                  <stop offset="100%" stopColor="#3E367E" />
                </linearGradient>
              </defs>

              {/* Soft luminous aura behind crystal (SVG radial gradient, zero heavy CSS blur) */}
              <ellipse cx="48" cy="68" rx="44" ry="52" fill={`url(#crys-aura-${uid})`} />

              {/* Upper facets */}
              <polygon points="48,10 22,52 36,58" fill={`url(#crys-top-l-${uid})`} />
              <polygon points="48,10 36,58 60,58" fill={`url(#crys-top-c-${uid})`} />
              <polygon points="48,10 60,58 74,52" fill={`url(#crys-top-r-${uid})`} />

              {/* Lower facets tapering to a crisp amethyst tip */}
              <polygon points="22,52 36,58 48,126" fill={`url(#crys-bot-l-${uid})`} />
              <polygon points="36,58 60,58 48,126" fill={`url(#crys-bot-c-${uid})`} />
              <polygon points="60,58 74,52 48,126" fill={`url(#crys-bot-r-${uid})`} />

              {/* Outer delicate amethyst rim and inner specular crystal ridges */}
              <polygon
                points="48,10 74,52 48,126 22,52"
                fill="none"
                stroke="#4F4698"
                strokeOpacity="0.35"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M48 10 L36 58 L48 126 M48 10 L60 58 L48 126 M22 52 L36 58 L60 58 L74 52"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.62"
                strokeWidth="1.15"
                strokeLinejoin="round"
              />

              {/* Crisp specular highlight shimmer on upper-left facet */}
              <polygon points="47,18 33,47 41,51" fill="#FFFFFF" opacity="0.34" />

              {/* Two tiny starlight glints near crown */}
              <path
                d="M30 24 L31.6 28.4 L36 30 L31.6 31.6 L30 36 L28.4 31.6 L24 30 L28.4 28.4 Z"
                fill="#FFFFFF"
                className="crystal-glint"
              />
              <circle cx="68" cy="36" r="2" fill="#E9D5FF" className="crystal-glint" />
            </svg>
          </div>
        </div>
      </div>

      {/* z-4: Front translucent wave layers and solid surface handoff that submerge the crystal */}
      <div className="absolute inset-x-0 bottom-0 z-[4]">
        <WaveDivider variant="hero" layer="front" />
      </div>

      {/* z-5: Water-surface concentric splash ripples, entry droplets, and rising bubble wake */}
      <div className="absolute inset-x-0 bottom-[56px] z-[5] flex items-center justify-center sm:bottom-[74px] md:bottom-[92px]">
        {/* Concentric elliptical water entry ripple rings (true SVG ellipses, no pill edges) */}
        <div ref={rippleOneRef} data-water-ripple className="absolute opacity-0">
          <svg viewBox="0 0 140 32" className="h-6 w-28 overflow-visible sm:h-7 sm:w-32">
            <ellipse
              cx="70"
              cy="16"
              rx="58"
              ry="10"
              fill="rgba(255, 255, 255, 0.22)"
              stroke="#7F78C8"
              strokeOpacity="0.62"
              strokeWidth="1.6"
            />
          </svg>
        </div>
        <div ref={rippleTwoRef} data-water-ripple className="absolute opacity-0">
          <svg viewBox="0 0 160 36" className="h-7 w-32 overflow-visible sm:h-8 sm:w-36">
            <ellipse
              cx="80"
              cy="18"
              rx="68"
              ry="11"
              fill="none"
              stroke="#C592C9"
              strokeOpacity="0.65"
              strokeWidth="1.35"
            />
          </svg>
        </div>

        {/* Entry splash droplets arcing above the surface */}
        {splashDrops.map((drop) => (
          <span
            key={drop.id}
            data-splash-drop
            data-dx={drop.dx}
            data-peaky={drop.peakY}
            className="absolute rounded-full opacity-0"
            style={{
              width: `${drop.size}px`,
              height: `${drop.size}px`,
              ...(drop.ring
                ? {
                    border: `1.25px solid ${drop.color}`,
                    backgroundColor: "rgba(255, 255, 255, 0.72)",
                  }
                : {
                    backgroundColor: drop.color,
                  }),
            }}
          />
        ))}

        {/* Rising underwater bubble wake trailing the crystal's plunge */}
        {wakeBubbles.map((wb) => (
          <span
            key={wb.id}
            data-wake-bubble
            data-startx={wb.startX}
            data-driftx={wb.driftX}
            data-starty={wb.startY}
            data-risey={wb.riseY}
            data-delay={wb.delay}
            className="absolute rounded-full opacity-0"
            style={{
              width: `${wb.size}px`,
              height: `${wb.size}px`,
              ...(wb.ring
                ? {
                    border: "1.3px solid rgba(79, 70, 152, 0.48)",
                    backgroundColor: "rgba(255, 255, 255, 0.75)",
                  }
                : {
                    backgroundColor: "#9E98DC",
                  }),
            }}
          />
        ))}
      </div>
    </div>
  );
}
