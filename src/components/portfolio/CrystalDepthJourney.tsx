import { useId, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type OrbitBubble = {
  id: string;
  left: string;
  top: string;
  size: number;
  ring: boolean;
  duration: string;
  delay: string;
};

// Tiny shimmering water bubbles that accompany the main crystal throughout its full-page descent.
const orbitBubbles: readonly OrbitBubble[] = [
  {
    id: "ob-1",
    left: "-14px",
    top: "18%",
    size: 5.5,
    ring: true,
    duration: "4.6s",
    delay: "-0.8s",
  },
  { id: "ob-2", left: "96%", top: "28%", size: 4.5, ring: false, duration: "5.2s", delay: "-2.1s" },
  { id: "ob-3", left: "-8px", top: "64%", size: 4, ring: false, duration: "4.9s", delay: "-3.4s" },
  { id: "ob-4", left: "102%", top: "70%", size: 6.5, ring: true, duration: "5.8s", delay: "-1.5s" },
  { id: "ob-5", left: "44%", top: "-10px", size: 5, ring: true, duration: "4.4s", delay: "-2.8s" },
];

// Full-page continuous plunging purple crystal journey:
// 1. Hovers prominently above the DERY wave horizon with unhurried initial descent so visitors can admire it clearly.
// 2. Plunges smoothly through the DERY waves behind Hero's front wave layer (z-[6]).
// 3. Continues swimming gracefully through every underwater section (Proyek, Tentang, Pengalaman) all the way to Footer.
// Sits at z-[4] (above section backgrounds & z-[2] phase crystals, cleanly behind z-[6] front waves & z-10 content cards).
export function CrystalDepthJourney() {
  const uid = useId().replace(/:/g, "");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const revealEl = revealRef.current;
      const trackEl = trackRef.current;
      if (typeof window === "undefined" || !revealEl || !trackEl) return;

      let cancelled = false;
      let rafId: number | null = null;
      let fallbackTimer: number | null = null;

      const getStartY = () => {
        const anchor = document.getElementById("crystal-hero-anchor");
        if (!anchor) return Math.round(window.innerHeight * 0.62);
        const docTop = anchor.getBoundingClientRect().top + window.scrollY;
        return Math.round(Math.min(window.innerHeight - 132, Math.max(120, docTop)));
      };

      const getRightLaneX = () => {
        const vw = window.innerWidth;
        if (vw >= 1360) return Math.round(vw * 0.435);
        if (vw >= 1200) return Math.round(vw * 0.42);
        if (vw >= 1024) return Math.round(vw * 0.38);
        return Math.round(vw * 0.34);
      };

      const getLeftLaneX = () => {
        const vw = window.innerWidth;
        if (vw >= 1360) return -Math.round(vw * 0.405);
        if (vw >= 1200) return -Math.round(vw * 0.39);
        if (vw >= 1024) return -Math.round(vw * 0.37);
        return -Math.round(vw * 0.34);
      };

      const getMidOpacity = () => (window.innerWidth < 1024 ? 0.46 : 0.84);

      // Reduced motion: synchronously lock at Hero anchor before revealing with zero jump.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(trackEl, { x: 0, y: getStartY(), scale: 1, opacity: 1 });
        gsap.set(revealEl, { opacity: 1 });
        return;
      }

      // Position synchronously before first paint so the crystal never flashes at top (y = 0).
      gsap.set(trackEl, { x: 0, y: getStartY(), rotation: 0, scale: 1.08, opacity: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.15,
          invalidateOnRefresh: true,
        },
      });

      // Phase 01 (0% -> 8%): Unhurried showcase: crystal stays clearly centered in sight while rising slightly to meet the water.
      tl.fromTo(
        trackEl,
        {
          x: 0,
          y: () => getStartY(),
          rotation: 0,
          scale: 1.08,
          opacity: 1,
        },
        {
          x: 0,
          y: () => Math.round(window.innerHeight * 0.44),
          rotation: 6,
          scale: 1.06,
          opacity: 1,
          duration: 0.08,
          ease: "power1.out",
        },
        0,
      )
        // Phase 01 -> 02 (8% -> 18%): Graceful plunge straight through the DERY wave horizon behind Hero's z-[6] front waves.
        .to(
          trackEl,
          {
            x: () => Math.round(getRightLaneX() * 0.3),
            y: () => Math.round(window.innerHeight * 0.56),
            rotation: 14,
            scale: 0.98,
            opacity: () => getMidOpacity(),
            duration: 0.1,
            ease: "sine.inOut",
          },
          0.08,
        )
        // Phase 02 (18% -> 40% · Proyek Pilihan): Glides clearly along the open right underwater gutter beside the project cards.
        .to(
          trackEl,
          {
            x: () => getRightLaneX(),
            y: () => Math.round(window.innerHeight * 0.42),
            rotation: 11,
            scale: 0.94,
            opacity: () => getMidOpacity(),
            duration: 0.14,
            ease: "power2.out",
          },
          0.18,
        )
        .to(
          trackEl,
          {
            x: () => getRightLaneX(),
            y: () => Math.round(window.innerHeight * 0.54),
            rotation: 7,
            scale: 0.94,
            opacity: () => getMidOpacity(),
            duration: 0.08,
            ease: "sine.inOut",
          },
          0.32,
        )
        // Phase 03 (40% -> 62% · Tentang & Keahlian): Crosses in the section transition into the pure left outer gutter (clear of bio copy).
        .to(
          trackEl,
          {
            x: () => getLeftLaneX(),
            y: () => Math.round(window.innerHeight * 0.44),
            rotation: -13,
            scale: 0.92,
            opacity: () => getMidOpacity(),
            duration: 0.12,
            ease: "sine.inOut",
          },
          0.4,
        )
        .to(
          trackEl,
          {
            x: () => getLeftLaneX(),
            y: () => Math.round(window.innerHeight * 0.54),
            rotation: -9,
            scale: 0.92,
            opacity: () => getMidOpacity(),
            duration: 0.1,
            ease: "sine.inOut",
          },
          0.52,
        )
        // Phase 04 (62% -> 82% · Pengalaman & Pendidikan): Drifts gracefully into the open right lane beside the centered timeline.
        .to(
          trackEl,
          {
            x: () => Math.round(getRightLaneX() * 0.85),
            y: () => Math.round(window.innerHeight * 0.46),
            rotation: 10,
            scale: 0.95,
            opacity: () => getMidOpacity(),
            duration: 0.2,
            ease: "sine.inOut",
          },
          0.62,
        )
        // Phase 05 (82% -> 100% · Kontak & Footer): Settles gently in the calm deep-water horizon, clearly visible until the very end.
        .to(
          trackEl,
          {
            x: () => (window.innerWidth < 640 ? -36 : -Math.round(window.innerWidth * 0.16)),
            y: () => Math.round(window.innerHeight * (window.innerWidth < 640 ? 0.56 : 0.66)),
            rotation: -5,
            scale: 0.96,
            opacity: 0.88,
            duration: 0.18,
            ease: "power2.out",
          },
          0.82,
        );

      // Wait briefly for webfont layout + ScrollTrigger sync (including restored scrollY on refresh),
      // then reveal smoothly at its locked destination so it never flashes at top (y = 0).
      let revealed = false;
      const revealLockedCrystal = () => {
        if (cancelled || revealed) return;
        revealed = true;
        ScrollTrigger.refresh();
        rafId = window.requestAnimationFrame(() => {
          if (cancelled) return;
          gsap.to(revealEl, {
            opacity: 1,
            duration: 0.34,
            ease: "power2.out",
          });
        });
      };

      if (document.fonts && document.fonts.status !== "loaded") {
        fallbackTimer = window.setTimeout(revealLockedCrystal, 140);
        document.fonts.ready.then(revealLockedCrystal).catch(revealLockedCrystal);
      } else {
        revealLockedCrystal();
      }

      return () => {
        cancelled = true;
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
      };
    },
    { scope: wrapperRef },
  );

  return (
    <div
      ref={wrapperRef}
      data-crystal-journey
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[4] overflow-hidden select-none"
    >
      <div ref={revealRef} data-crystal-reveal className="flex w-full justify-center opacity-0">
        <div ref={trackRef} data-hero-crystal className="relative will-change-transform">
          <div className="crystal-idle-float relative">
            {/* Accompanying tiny bubble dots trailing the crystal across all underwater phases */}
            {orbitBubbles.map((bubble) => (
              <span
                key={bubble.id}
                data-crystal-orbit-bubble
                className="water-bubble-dot absolute rounded-full"
                style={{
                  left: bubble.left,
                  top: bubble.top,
                  width: `${bubble.size}px`,
                  height: `${bubble.size}px`,
                  animationDuration: bubble.duration,
                  animationDelay: bubble.delay,
                  ...(bubble.ring
                    ? {
                        border: "1.25px solid rgba(158, 152, 220, 0.78)",
                        backgroundColor: "rgba(255, 255, 255, 0.68)",
                      }
                    : {
                        backgroundColor: "#C592C9",
                        opacity: 0.62,
                      }),
                }}
              />
            ))}

            <svg
              viewBox="0 0 96 136"
              className="h-[92px] w-[65px] overflow-visible sm:h-[106px] sm:w-[75px] md:h-[118px] md:w-[84px]"
            >
              <defs>
                <radialGradient id={`jc-aura-${uid}`} cx="50%" cy="48%" r="50%">
                  <stop offset="0%" stopColor="#C592C9" stopOpacity="0.38" />
                  <stop offset="55%" stopColor="#9E98DC" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#7F98E6" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`jc-top-l-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F7EEFF" />
                  <stop offset="100%" stopColor="#D6B4F4" />
                </linearGradient>
                <linearGradient id={`jc-top-c-${uid}`} x1="20%" y1="0%" x2="80%" y2="100%">
                  <stop offset="0%" stopColor="#E3C4F9" />
                  <stop offset="55%" stopColor="#B89AE6" />
                  <stop offset="100%" stopColor="#8E87DC" />
                </linearGradient>
                <linearGradient id={`jc-top-r-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#B8A9EC" />
                  <stop offset="100%" stopColor="#7F98E6" />
                </linearGradient>
                <linearGradient id={`jc-bot-l-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#B99AE6" />
                  <stop offset="100%" stopColor="#6F67C2" />
                </linearGradient>
                <linearGradient id={`jc-bot-c-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#8879D4" />
                  <stop offset="100%" stopColor="#4F4698" />
                </linearGradient>
                <linearGradient id={`jc-bot-r-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6D63BD" />
                  <stop offset="100%" stopColor="#3E367E" />
                </linearGradient>
              </defs>

              {/* Soft luminous aura behind crystal */}
              <ellipse cx="48" cy="68" rx="46" ry="54" fill={`url(#jc-aura-${uid})`} />

              {/* Upper amethyst facets */}
              <polygon points="48,10 22,52 36,58" fill={`url(#jc-top-l-${uid})`} />
              <polygon points="48,10 36,58 60,58" fill={`url(#jc-top-c-${uid})`} />
              <polygon points="48,10 60,58 74,52" fill={`url(#jc-top-r-${uid})`} />

              {/* Lower amethyst facets tapering to point */}
              <polygon points="22,52 36,58 48,126" fill={`url(#jc-bot-l-${uid})`} />
              <polygon points="36,58 60,58 48,126" fill={`url(#jc-bot-c-${uid})`} />
              <polygon points="60,58 74,52 48,126" fill={`url(#jc-bot-r-${uid})`} />

              {/* Crisp translucent crystal edges & inner specular ridges */}
              <polygon
                points="48,10 74,52 48,126 22,52"
                fill="none"
                stroke="#4F4698"
                strokeOpacity="0.38"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M48 10 L36 58 L48 126 M48 10 L60 58 L48 126 M22 52 L36 58 L60 58 L74 52"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.68"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />

              {/* Luminous specular sheen on upper-left facet */}
              <polygon points="47,18 33,47 41,51" fill="#FFFFFF" opacity="0.38" />

              {/* Starlight crown glints */}
              <path
                d="M30 24 L31.6 28.4 L36 30 L31.6 31.6 L30 36 L28.4 31.6 L24 30 L28.4 28.4 Z"
                fill="#FFFFFF"
                className="crystal-glint"
              />
              <circle cx="68" cy="36" r="2.2" fill="#E9D5FF" className="crystal-glint" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
