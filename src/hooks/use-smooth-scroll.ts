import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let activeLenis: Lenis | null = null;
let scrollLockCount = 0;

// Pauses Lenis smooth scroll while modals or drawers are open so inner containers scroll natively.
export function pauseSmoothScroll() {
  scrollLockCount += 1;
  activeLenis?.stop();
}

export function resumeSmoothScroll() {
  scrollLockCount = Math.max(0, scrollLockCount - 1);
  if (scrollLockCount === 0) {
    activeLenis?.start();
  }
}

// Programmatically scrolls to any section id with forced Lenis interrupt so repeated clicks
// or clicks during active scroll inertia never silently fail.
export function scrollToSection(id: string) {
  if (typeof window === "undefined") return;
  const cleanId = id.replace(/^#/, "");
  const target = document.getElementById(cleanId);
  if (!target) return;

  const top =
    cleanId === "beranda"
      ? 0
      : Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - 76));

  const nextHash = `#${cleanId}`;
  if (window.location.hash !== nextHash) {
    window.history.replaceState(null, "", nextHash);
  }

  if (activeLenis) {
    activeLenis.scrollTo(top, { immediate: false, force: true });
  } else {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  }
}

// Syncs Lenis smooth scrolling with GSAP's ticker so ScrollTrigger positions stay exact.
export function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      anchors: { offset: -76 },
      stopInertiaOnNavigate: true,
    });

    activeLenis = lenis;
    if (scrollLockCount > 0) {
      lenis.stop();
    }

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onFontsReady = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(onFontsReady).catch(() => {});

    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(onTick);
      if (activeLenis === lenis) {
        activeLenis = null;
      }
      lenis.destroy();
    };
  }, []);
}
