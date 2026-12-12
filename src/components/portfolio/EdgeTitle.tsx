import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type EdgeTitleProps = {
  label: string;
};

// Kinetic vertical edge typography on wide desktops, gliding smoothly with scroll progress.
export function EdgeTitle({ label }: EdgeTitleProps) {
  const elRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = elRef.current;
      if (!el || typeof window === "undefined") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const parent = el.parentElement;
      if (!parent) return;

      gsap.fromTo(
        el,
        { y: 42 },
        {
          y: -42,
          ease: "none",
          scrollTrigger: {
            trigger: parent,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.15,
          },
        },
      );
    },
    { scope: elRef },
  );

  return (
    <div
      ref={elRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 right-4 z-10 hidden -translate-y-1/2 select-none xl:flex items-center"
    >
      <span
        className="font-display text-5xl font-medium italic tracking-[0.14em] text-lavender/35"
        style={{ writingMode: "vertical-rl" }}
      >
        {label}
      </span>
    </div>
  );
}
