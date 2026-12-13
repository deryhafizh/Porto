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

// Entry splash micro-droplets bursting gently when the main purple crystal pierces the DERY waves.
const splashDrops: readonly SplashDrop[] = [
  { id: "sp-1", dx: -64, peakY: -36, size: 5.5, ring: true, color: "#C592C9" },
  { id: "sp-2", dx: -42, peakY: -50, size: 4.5, ring: false, color: "#9E98DC" },
  { id: "sp-3", dx: -22, peakY: -40, size: 6.5, ring: true, color: "#7F98E6" },
  { id: "sp-4", dx: -9, peakY: -26, size: 4, ring: false, color: "#C592C9" },
  { id: "sp-5", dx: 11, peakY: -28, size: 4, ring: false, color: "#9E98DC" },
  { id: "sp-6", dx: 24, peakY: -42, size: 6.5, ring: true, color: "#C592C9" },
  { id: "sp-7", dx: 44, peakY: -48, size: 4.5, ring: false, color: "#7F98E6" },
  { id: "sp-8", dx: 66, peakY: -34, size: 5.5, ring: true, color: "#9E98DC" },
];

// Underwater bubble trail rising along the water surface after the crystal plunges through.
const wakeBubbles: readonly WakeBubble[] = [
  {
    id: "wk-1",
    startX: -18,
    driftX: -28,
    startY: 36,
    riseY: -52,
    size: 6,
    ring: true,
    delay: 0.34,
  },
  { id: "wk-2", startX: 14, driftX: 22, startY: 42, riseY: -58, size: 5, ring: false, delay: 0.38 },
  { id: "wk-3", startX: -6, driftX: -16, startY: 50, riseY: -64, size: 7, ring: true, delay: 0.44 },
  {
    id: "wk-4",
    startX: 20,
    driftX: 30,
    startY: 38,
    riseY: -46,
    size: 4.5,
    ring: false,
    delay: 0.48,
  },
  {
    id: "wk-5",
    startX: -24,
    driftX: -34,
    startY: 46,
    riseY: -44,
    size: 5.5,
    ring: true,
    delay: 0.54,
  },
  { id: "wk-6", startX: 4, driftX: 12, startY: 56, riseY: -66, size: 6.5, ring: true, delay: 0.58 },
];

// Hero Water Stage: hosts DERY watermark (z-[1]), ambient micro-bubbles & flanking hero crystal shards (z-[1]),
// back wave (z-[2]), anchor for the full-page CrystalDepthJourney (z-[4]),
// front translucent water waves (z-[6]) that wash over the crystal during plunge,
// and unhurried SVG elliptical water ripples + splash/wake micro-bubbles (z-[7]).
export function HeroCrystalPlunge({ depthTypeRef }: HeroCrystalPlungeProps) {
  const uid = useId().replace(/:/g, "");
  const stageRef = useRef<HTMLDivElement>(null);
  const rippleOneRef = useRef<HTMLDivElement>(null);
  const rippleTwoRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const stageEl = stageRef.current;
      if (typeof window === "undefined" || !stageEl) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const heroEl = stageEl.closest("section") ?? stageEl;

      // Slower, unhurried splash window synced with CrystalDepthJourney's water entry phase
      // so visitors clearly admire the crystal first, then see ripples & droplets bloom at center screen.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl,
          start: "top top-=110",
          end: () => `+=${Math.round(Math.max(520, heroEl.offsetHeight * 0.72))}`,
          scrub: 1.0,
          invalidateOnRefresh: true,
        },
      });

      // Concentric elliptical water entry ripples expanding slowly along the wave crest.
      if (rippleOneRef.current) {
        tl.fromTo(
          rippleOneRef.current,
          { scaleX: 0.35, scaleY: 0.55, opacity: 0 },
          { scaleX: 1.35, scaleY: 1.05, opacity: 0.92, duration: 0.22, ease: "power2.out" },
          0.12,
        ).to(
          rippleOneRef.current,
          { scaleX: 2.2, scaleY: 1.32, opacity: 0, duration: 0.32, ease: "power1.out" },
          0.34,
        );
      }

      if (rippleTwoRef.current) {
        tl.fromTo(
          rippleTwoRef.current,
          { scaleX: 0.35, scaleY: 0.55, opacity: 0 },
          { scaleX: 1.5, scaleY: 1.12, opacity: 0.74, duration: 0.22, ease: "power2.out" },
          0.2,
        ).to(
          rippleTwoRef.current,
          { scaleX: 2.6, scaleY: 1.44, opacity: 0, duration: 0.34, ease: "power1.out" },
          0.42,
        );
      }

      // Splash micro-bubbles arcing gently upward & outward around the entry point.
      const splashNodes = stageEl.querySelectorAll<HTMLElement>("[data-splash-drop]");
      splashNodes.forEach((node) => {
        const dx = Number(node.dataset["dx"] ?? 0);
        const peakY = Number(node.dataset["peaky"] ?? -32);
        tl.fromTo(
          node,
          { x: 0, y: 0, scale: 0.72, opacity: 0 },
          {
            x: dx * 0.65,
            y: peakY,
            scale: 1.16,
            opacity: 0.94,
            duration: 0.22,
            ease: "power2.out",
          },
          0.15,
        ).to(
          node,
          {
            x: dx,
            y: peakY + 20,
            scale: 0.8,
            opacity: 0,
            duration: 0.28,
            ease: "power1.in",
          },
          0.37,
        );
      });

      // Rising underwater bubble wake lingering as the crystal dives into the sections below.
      const wakeNodes = stageEl.querySelectorAll<HTMLElement>("[data-wake-bubble]");
      wakeNodes.forEach((node) => {
        const startX = Number(node.dataset["startx"] ?? 0);
        const driftX = Number(node.dataset["driftx"] ?? 0);
        const startY = Number(node.dataset["starty"] ?? 40);
        const riseY = Number(node.dataset["risey"] ?? -50);
        const startAt = Number(node.dataset["delay"] ?? 0.38);
        tl.fromTo(
          node,
          { x: startX, y: startY, scale: 0.75, opacity: 0 },
          {
            x: (startX + driftX) * 0.5,
            y: (startY + riseY) * 0.35,
            scale: 1.1,
            opacity: 0.9,
            duration: 0.18,
            ease: "power1.out",
          },
          startAt,
        ).to(
          node,
          {
            x: driftX,
            y: riseY,
            scale: 0.84,
            opacity: 0,
            duration: 0.26,
            ease: "none",
          },
          startAt + 0.18,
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
      className="pointer-events-none relative mt-6 h-60 w-full select-none sm:mt-8 sm:h-68 md:h-76"
    >
      {/* Anchor marker used by CrystalDepthJourney to align the main crystal right above the DERY waves at scrollY = 0 */}
      <div id="crystal-hero-anchor" className="absolute inset-x-0 top-1 h-1 sm:top-2 md:top-3" />

      {/* z-1: Depth-occluded giant editorial DERY watermark behind the crystal and waves */}
      <div
        ref={depthTypeRef}
        className="absolute inset-x-0 bottom-6 z-[1] flex justify-center overflow-hidden sm:bottom-8 md:bottom-10"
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

      {/* z-1: Ambient micro-bubbles + two subtle flanking floating crystal shards in Hero */}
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

        {/* Flanking miniature hero background shards floating gently near the wave edges */}
        <div
          data-hero-bg-shard
          className="crystal-bg-float absolute bottom-[46%] left-[12%] opacity-40 sm:left-[18%]"
        >
          <svg viewBox="0 0 40 60" className="h-10 w-7 overflow-visible sm:h-12 sm:w-8">
            <defs>
              <linearGradient id={`hs-l-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F3E6FF" />
                <stop offset="55%" stopColor="#C592C9" />
                <stop offset="100%" stopColor="#7F98E6" />
              </linearGradient>
            </defs>
            <polygon points="20,4 32,24 20,56 8,24" fill={`url(#hs-l-${uid})`} />
            <path
              d="M20 4 L20 56 M8 24 L32 24"
              stroke="#FFFFFF"
              strokeOpacity="0.6"
              strokeWidth="1"
            />
          </svg>
        </div>

        <div
          data-hero-bg-shard
          className="crystal-bg-float-alt absolute right-[12%] bottom-[42%] opacity-38 sm:right-[18%]"
        >
          <svg viewBox="0 0 40 60" className="h-9 w-6 overflow-visible sm:h-11 sm:w-7">
            <defs>
              <linearGradient id={`hs-r-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E9D5FF" />
                <stop offset="55%" stopColor="#9E98DC" />
                <stop offset="100%" stopColor="#4F4698" />
              </linearGradient>
            </defs>
            <polygon points="20,4 31,26 20,56 9,26" fill={`url(#hs-r-${uid})`} />
            <path
              d="M20 4 L20 56 M9 26 L31 26"
              stroke="#FFFFFF"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>

      {/* z-2: Back wave crest behind the main plunging crystal (z-[4]) */}
      <div className="absolute inset-x-0 bottom-0 z-[2]">
        <WaveDivider variant="hero" layer="back" />
      </div>

      {/* z-6: Front translucent wave layers + solid surface handoff that wash OVER the crystal (z-[4]) */}
      <div className="absolute inset-x-0 bottom-0 z-[6]">
        <WaveDivider variant="hero" layer="front" />
      </div>

      {/* z-7: Water-surface concentric SVG elliptical ripples, splash drops, and rising bubble wake */}
      <div className="absolute inset-x-0 bottom-[56px] z-[7] flex items-center justify-center sm:bottom-[74px] md:bottom-[92px]">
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
