import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap } from "gsap";

type ScrollCatCompanionProps = {
  activeSection: string;
};

const sectionGreetings: Record<string, string> = {
  beranda: "Meow! Selamat datang di portofolio Dery.",
  proyek: "Yuk coba Live Demo proyeknya!",
  tentang: "Belajar pelan-pelan lewat proyek nyata.",
  keahlian: "Klik skill untuk melihat buktinya!",
  pengalaman: "Perjalanan Informatika Gunadarma '25.",
  kontak: "Punya ide seru? Yuk ngobrol!",
};

// Interactive pastel cat companion that travels along the page and hops rhythmically
// with squash-and-stretch physics as the user scrolls down or up.
export function ScrollCatCompanion({ activeSection }: ScrollCatCompanionProps) {
  const uid = useId().replace(/:/g, "");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const bodyGroupRef = useRef<SVGGElement>(null);
  const shadowRef = useRef<SVGEllipseElement>(null);
  const tailRef = useRef<SVGPathElement>(null);

  const [isJumping, setIsJumping] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [facingRight, setFacingRight] = useState(false);
  const [bubbleText, setBubbleText] = useState<string | null>(null);

  const lastScrollYRef = useRef(0);
  const distanceAccumRef = useRef(0);
  const lastHopAtRef = useRef(0);
  const hopTlRef = useRef<gsap.core.Timeline | null>(null);
  const bubbleTimerRef = useRef<number | null>(null);

  const triggerHop = useCallback((height = 30, tiltDir = 1) => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const bodyEl = bodyGroupRef.current;
    const shadowEl = shadowRef.current;
    if (!bodyEl || !shadowEl) return;

    hopTlRef.current?.kill();
    setIsJumping(true);

    const tl = gsap.timeline({
      onComplete: () => {
        setIsJumping(false);
      },
    });

    tl.to(bodyEl, {
      scaleX: 1.13,
      scaleY: 0.86,
      y: 3,
      duration: 0.065,
      ease: "power2.in",
      transformOrigin: "50% 92%",
    })
      .to(
        bodyEl,
        {
          scaleX: 0.9,
          scaleY: 1.13,
          y: -height,
          rotation: tiltDir * -7,
          duration: 0.17,
          ease: "power2.out",
          transformOrigin: "50% 92%",
        },
        ">",
      )
      .to(
        shadowEl,
        {
          scaleX: 0.56,
          opacity: 0.3,
          duration: 0.17,
          ease: "power2.out",
          transformOrigin: "50% 50%",
        },
        "<",
      )
      .to(
        bodyEl,
        {
          scaleX: 1.12,
          scaleY: 0.87,
          y: 2,
          rotation: 0,
          duration: 0.16,
          ease: "power2.in",
          transformOrigin: "50% 92%",
        },
        ">",
      )
      .to(
        shadowEl,
        {
          scaleX: 1.08,
          opacity: 0.85,
          duration: 0.16,
          ease: "power2.in",
          transformOrigin: "50% 50%",
        },
        "<",
      )
      .to(
        bodyEl,
        {
          scaleX: 1,
          scaleY: 1,
          y: 0,
          duration: 0.14,
          ease: "back.out(2.2)",
          transformOrigin: "50% 92%",
        },
        ">",
      )
      .to(
        shadowEl,
        {
          scaleX: 1,
          opacity: 0.65,
          duration: 0.14,
          ease: "power2.out",
          transformOrigin: "50% 50%",
        },
        "<",
      );

    hopTlRef.current = tl;
  }, []);

  // Scroll-driven hopping and continuous horizontal perch drift across the journey.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    lastScrollYRef.current = window.scrollY;
    const xTo =
      !reduced && wrapperRef.current
        ? gsap.quickTo(wrapperRef.current, "x", { duration: 0.55, ease: "power3.out" })
        : null;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;
      lastScrollYRef.current = currentY;
      if (Math.abs(delta) < 1) return;

      const scrollingDown = delta > 0;
      setFacingRight(!scrollingDown);

      if (reduced) return;

      // Subtle sinusoidal horizontal sway across scroll depth (continuous journey feel).
      const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, currentY / scrollable));
      const swayX = Math.sin(progress * Math.PI * 3) * -14;
      xTo?.(swayX);

      distanceAccumRef.current += Math.abs(delta);
      const now = performance.now();
      if (distanceAccumRef.current >= 135 && now - lastHopAtRef.current >= 320) {
        distanceAccumRef.current = 0;
        lastHopAtRef.current = now;
        const speedBoost = Math.min(12, Math.abs(delta) * 0.15);
        triggerHop(26 + speedBoost, scrollingDown ? 1 : -1);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      hopTlRef.current?.kill();
    };
  }, [triggerHop]);

  useEffect(() => {
    return () => {
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  const handleCatClick = () => {
    triggerHop(36, facingRight ? -1 : 1);
    const nextText =
      sectionGreetings[activeSection] ?? "Meow! Terima kasih sudah mampir ke portofolio ini.";
    setBubbleText(nextText);
    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => {
      setBubbleText(null);
    }, 2600);
  };

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none fixed right-3 bottom-3 z-40 flex flex-col items-end sm:right-6 sm:bottom-5"
    >
      {/* Contextual greeting chip shown briefly on click */}
      <AnimatePresence>
        {bubbleText && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto mb-1.5 max-w-[210px] rounded-2xl rounded-br-sm border border-border-strong/60 bg-background px-3.5 py-2 text-xs font-medium leading-snug text-foreground shadow-[0_10px_24px_-12px_rgba(79,70,152,0.35)]"
          >
            {bubbleText}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={handleCatClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Sapa kucing pendamping portofolio"
        title="Klik untuk menyapa"
        className="pointer-events-auto group relative flex h-16 w-16 items-end justify-center rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink sm:h-20 sm:w-20"
      >
        <svg
          viewBox="0 0 96 108"
          className={`h-full w-full overflow-visible transition-transform duration-300 ${
            facingRight ? "-scale-x-100" : "scale-x-100"
          }`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`cat-pastel-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C592C9" />
              <stop offset="52%" stopColor="#9E98DC" />
              <stop offset="100%" stopColor="#7F98E6" />
            </linearGradient>
          </defs>

          {/* Ground contact shadow that reacts to jump height */}
          <ellipse ref={shadowRef} cx="48" cy="97" rx="22" ry="5" fill="#4F4698" opacity="0.22" />

          {/* Main animated cat body */}
          <g ref={bodyGroupRef}>
            {/* Wagging curved tail */}
            <path
              ref={tailRef}
              d="M66 84 C80 82 86 68 78 58 C74 53 68 56 71 62"
              fill="none"
              stroke="#1E293B"
              strokeWidth="4.5"
              strokeLinecap="round"
              className={isHovered || isJumping ? "cat-tail-fast" : "cat-tail-idle"}
            />
            <path
              d="M66 84 C80 82 86 68 78 58 C74 53 68 56 71 62"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              className={isHovered || isJumping ? "cat-tail-fast" : "cat-tail-idle"}
            />

            {/* Soft plump sitting body */}
            <path
              d="M28 84 C27 68 33 56 48 56 C63 56 69 68 68 84 C68 91 61 94 48 94 C35 94 28 91 28 84 Z"
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />

            {/* Subtle pastel belly crescent */}
            <ellipse cx="48" cy="79" rx="11" ry="9" fill="#F3F0FA" />

            {/* Collar ribbon in signature pastel gradient */}
            <path
              d="M34 62 Q48 68 62 62"
              fill="none"
              stroke={`url(#cat-pastel-${uid})`}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle
              cx="48"
              cy="67"
              r="3.2"
              fill={`url(#cat-pastel-${uid})`}
              stroke="#1E293B"
              strokeWidth="1.4"
            />

            {/* Head + Ears */}
            <g className={isHovered ? "cat-head-perk" : ""}>
              {/* Left & right ears */}
              <path
                d="M28 45 L25 22 L42 33 Z"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path d="M29 40 L28 28 L38 35 Z" fill={`url(#cat-pastel-${uid})`} opacity="0.85" />

              <path
                d="M68 45 L71 22 L54 33 Z"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path d="M67 40 L68 28 L58 35 Z" fill={`url(#cat-pastel-${uid})`} opacity="0.85" />

              {/* Round chibi head */}
              <ellipse
                cx="48"
                cy="47"
                rx="23"
                ry="19"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="2.4"
              />

              {/* Forehead pastel stripe */}
              <path
                d="M45 29 L48 35 L51 29"
                fill="none"
                stroke={`url(#cat-pastel-${uid})`}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Rosy pastel cheeks */}
              <ellipse cx="33" cy="52" rx="4" ry="2.4" fill="#C592C9" opacity="0.48" />
              <ellipse cx="63" cy="52" rx="4" ry="2.4" fill="#C592C9" opacity="0.48" />

              {/* Eyes: happy ^ ^ when hopping or hovered, blinking round eyes when idle */}
              {isJumping || isHovered ? (
                <g
                  fill="none"
                  stroke="#1E293B"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M35 48 Q39 43 43 48" />
                  <path d="M53 48 Q57 43 61 48" />
                </g>
              ) : (
                <g className="cat-eyes-blink">
                  <circle cx="39" cy="47" r="3.2" fill="#1E293B" />
                  <circle cx="38" cy="45.8" r="1.1" fill="#FFFFFF" />
                  <circle cx="57" cy="47" r="3.2" fill="#1E293B" />
                  <circle cx="56" cy="45.8" r="1.1" fill="#FFFFFF" />
                </g>
              )}

              {/* Tiny nose & :3 smile */}
              <polygon points="46.5,51 49.5,51 48,53" fill="#9E98DC" />
              <path
                d="M44 54.5 Q46 57 48 54.5 Q50 57 52 54.5"
                fill="none"
                stroke="#1E293B"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </g>

            {/* Front paws: extend slightly downward when mid-air */}
            <g
              className={
                isJumping
                  ? "translate-y-1 transition-transform duration-150"
                  : "transition-transform duration-150"
              }
            >
              <ellipse
                cx="39"
                cy="91"
                rx="5.5"
                ry="4"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="2.2"
              />
              <ellipse
                cx="57"
                cy="91"
                rx="5.5"
                ry="4"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="2.2"
              />
            </g>
          </g>
        </svg>
      </button>
    </div>
  );
}
