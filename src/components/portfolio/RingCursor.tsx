import { useEffect, useRef } from "react";
import { gsap } from "gsap";

// Damped circular ring follower inspired by @kryntixstudio's interactive cards.
// Keeps the native pointer untouched and disables itself on coarse/touch & reduced-motion devices.
export function RingCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!ring || !label || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const xTo = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const yTo = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });

    let visible = false;
    let lastX = -1;
    let lastY = -1;

    const setCursorMode = (mode: "default" | "project" | "interactive", text = "") => {
      if (mode === "project") {
        label.textContent = text || "Lihat";
        gsap.to(ring, {
          width: 68,
          height: 68,
          backgroundColor: "rgba(255, 255, 255, 0.88)",
          borderColor: "rgba(79, 70, 152, 0.55)",
          duration: 0.24,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(label, {
          opacity: 1,
          scale: 1,
          duration: 0.2,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else if (mode === "interactive") {
        label.textContent = "";
        gsap.to(ring, {
          width: 24,
          height: 24,
          backgroundColor: "rgba(158, 152, 220, 0.16)",
          borderColor: "rgba(79, 70, 152, 0.72)",
          duration: 0.22,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(label, { opacity: 0, scale: 0.8, duration: 0.15, overwrite: "auto" });
      } else {
        label.textContent = "";
        gsap.to(ring, {
          width: 34,
          height: 34,
          backgroundColor: "rgba(158, 152, 220, 0.05)",
          borderColor: "rgba(127, 152, 230, 0.52)",
          duration: 0.26,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(label, { opacity: 0, scale: 0.8, duration: 0.15, overwrite: "auto" });
      }
    };

    const evaluateTarget = (target: HTMLElement | null) => {
      const projectTarget = target?.closest<HTMLElement>("[data-cursor-label]");
      if (projectTarget) {
        setCursorMode("project", projectTarget.dataset["cursorLabel"] || "Lihat");
        return;
      }
      const interactiveTarget = target?.closest("a[href], button:not(:disabled), input, textarea");
      if (interactiveTarget) {
        setCursorMode("interactive");
        return;
      }
      setCursorMode("default");
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!visible) {
        visible = true;
        gsap.set(ring, { x: e.clientX, y: e.clientY });
        gsap.to(ring, { opacity: 1, duration: 0.25, ease: "power2.out" });
      } else {
        xTo(e.clientX);
        yTo(e.clientY);
      }

      evaluateTarget(e.target as HTMLElement | null);
    };

    const onScroll = () => {
      if (!visible || lastX < 0 || lastY < 0) return;
      evaluateTarget(document.elementFromPoint(lastX, lastY) as HTMLElement | null);
    };

    const onLeave = () => {
      visible = false;
      gsap.to(ring, { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(ring);
      gsap.killTweensOf(label);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="ring-cursor pointer-events-none fixed top-0 left-0 z-[65] h-[34px] w-[34px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-periwinkle/55 opacity-0 shadow-[0_4px_16px_-6px_rgba(158,152,220,0.45)]"
    >
      <span
        ref={labelRef}
        className="font-sans text-[11px] font-semibold tracking-wide text-accent-ink opacity-0"
      />
    </div>
  );
}
