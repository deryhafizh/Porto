import { useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { timelineEntries } from "@/data/portfolio";
import { EdgeTitle } from "./EdgeTitle";
import { PhaseBackgroundCrystals } from "./PhaseBackgroundCrystals";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (typeof window === "undefined") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      let split: SplitText | undefined;
      if (headingRef.current) {
        split = SplitText.create(headingRef.current, {
          type: "words",
          mask: "words",
          aria: "auto",
        });
        gsap.from(split.words, {
          yPercent: 100,
          opacity: 0,
          duration: 0.72,
          ease: "power4.out",
          stagger: 0.04,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 86%",
            once: true,
          },
        });
      }

      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-timeline-track]",
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.7,
            },
          },
        );
      }

      gsap.from("[data-timeline-entry]", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.16,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "[data-timeline-track]",
          start: "top 80%",
          once: true,
        },
      });

      return () => split?.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="pengalaman"
      ref={sectionRef}
      className="relative overflow-x-clip bg-surface py-16 sm:py-24"
    >
      <PhaseBackgroundCrystals variant="pengalaman" />
      <EdgeTitle label="Timeline" />
      <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-left sm:text-center">
          <p className="editorial-kicker">05 &middot; Pengalaman &amp; Pendidikan</p>
          <h2
            ref={headingRef}
            className="mt-2 font-display font-semibold tracking-[-0.02em] text-foreground"
            style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.75rem)", lineHeight: 1.1 }}
          >
            Perjalanan kuliah dan{" "}
            <span className="italic font-medium text-accent-ink">praktik mandiri</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Ringkasan latar belakang pendidikan dan aktivitas membangun proyek nyata yang sedang
            saya jalani saat ini.
          </p>
        </div>

        {/* Scroll-scrubbed vertical timeline */}
        <div data-timeline-track className="relative mt-12 pl-8 sm:pl-11">
          {/* Base hairline */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-[2px] rounded-full bg-border sm:left-[15px]"
          />
          {/* Animated pastel gradient spine */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-[2px] origin-top rounded-full sm:left-[15px]"
            style={{ backgroundImage: "var(--gradient-pastel)" }}
          />

          <ol className="space-y-10">
            {timelineEntries.map((entry, idx) => (
              <li key={entry.id} data-timeline-entry className="relative">
                {/* Diamond node marker */}
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[27px] flex h-5 w-5 rotate-45 items-center justify-center rounded-[4px] border border-accent-ink/40 bg-background shadow-xs sm:-left-[35px]"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-[2px]"
                    style={{ backgroundImage: "var(--gradient-pastel)" }}
                  />
                </span>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-mono text-xs font-medium text-accent-ink">
                    {entry.period}
                  </span>
                  <span className="text-border-strong" aria-hidden="true">
                    /
                  </span>
                  <span className="rounded-md bg-tint px-2 py-0.5 text-xs font-semibold text-accent-ink">
                    {entry.type}
                  </span>
                  <span className="ml-auto hidden font-mono text-xs text-muted-foreground sm:inline">
                    {idx === 0 ? "I" : "II"}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.015em] text-foreground">
                  {entry.role}
                </h3>
                <p className="text-sm font-semibold text-accent-ink">{entry.institution}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {entry.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-border/80 pt-3.5 text-sm text-foreground">
                  {entry.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-ink"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
