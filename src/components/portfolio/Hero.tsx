import { useId, useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import { WaveDivider } from "./WaveDivider";

gsap.registerPlugin(useGSAP, SplitText);

type HeroProps = {
  onSelectProject: (projectId: string) => void;
  wavesPaused: boolean;
  onToggleWaves: () => void;
};

export function Hero({ onSelectProject, wavesPaused, onToggleWaves }: HeroProps) {
  const uid = useId().replace(/:/g, "");
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (typeof window === "undefined") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      let split: SplitText | undefined;
      if (headlineRef.current) {
        split = SplitText.create(headlineRef.current, {
          type: "words",
          mask: "words",
          aria: "auto",
        });

        gsap.from(split.words, {
          yPercent: 105,
          opacity: 0,
          duration: 0.85,
          ease: "power4.out",
          stagger: 0.045,
          clearProps: "transform,opacity",
        });
      }

      gsap.from("[data-hero-item]", {
        y: 18,
        opacity: 0,
        duration: 0.72,
        ease: "power3.out",
        stagger: 0.09,
        delay: 0.16,
        clearProps: "transform,opacity",
      });

      return () => {
        split?.revert();
      };
    },
    { scope: heroRef },
  );

  return (
    <section
      id="beranda"
      ref={heroRef}
      className="relative overflow-x-clip bg-background pt-12 sm:pt-16 lg:pt-24"
    >
      {/* Flowing ambient pastel silk wave ribbons behind the Hero canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-[440px] overflow-hidden opacity-90 sm:h-[520px]"
      >
        <svg
          viewBox="0 0 2880 420"
          fill="none"
          preserveAspectRatio="none"
          className="wave-ribbon-slow absolute top-0 left-0 h-full w-[200%]"
        >
          <defs>
            <linearGradient
              id={`hero-rib-1-${uid}`}
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="2880"
              y2="0"
            >
              <stop offset="0%" stopColor="#C592C9" stopOpacity="0.16" />
              <stop offset="25%" stopColor="#9E98DC" stopOpacity="0.14" />
              <stop offset="50%" stopColor="#7F98E6" stopOpacity="0.16" />
              <stop offset="75%" stopColor="#9E98DC" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#C592C9" stopOpacity="0.16" />
            </linearGradient>
          </defs>
          <path
            d="M0,185 C360,115 1080,255 1440,185 C1800,115 2520,255 2880,185 L2880,248 C2520,318 1800,178 1440,248 C1080,318 360,178 0,248 Z"
            fill={`url(#hero-rib-1-${uid})`}
          />
          <path
            d="M0,185 C360,115 1080,255 1440,185 C1800,115 2520,255 2880,185"
            stroke="#9E98DC"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
        </svg>

        <svg
          viewBox="0 0 2880 420"
          fill="none"
          preserveAspectRatio="none"
          className="wave-ribbon-reverse absolute top-8 left-0 h-full w-[200%]"
        >
          <defs>
            <linearGradient
              id={`hero-rib-2-${uid}`}
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="2880"
              y2="0"
            >
              <stop offset="0%" stopColor="#7F98E6" stopOpacity="0.14" />
              <stop offset="25%" stopColor="#9E98DC" stopOpacity="0.12" />
              <stop offset="50%" stopColor="#C592C9" stopOpacity="0.14" />
              <stop offset="75%" stopColor="#9E98DC" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#7F98E6" stopOpacity="0.14" />
            </linearGradient>
          </defs>
          <path
            d="M0,250 C360,310 1080,190 1440,250 C1800,310 2520,190 2880,250 L2880,295 C2520,235 1800,355 1440,295 C1080,235 360,355 0,295 Z"
            fill={`url(#hero-rib-2-${uid})`}
          />
          <path
            d="M0,250 C360,310 1080,190 1440,250 C1800,310 2520,190 2880,250"
            stroke="#C592C9"
            strokeOpacity="0.24"
            strokeWidth="1.1"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Primary editorial headline column */}
          <div className="lg:col-span-7 xl:pl-8">
            <p data-hero-item className="editorial-kicker flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 shrink-0 rotate-45 rounded-[1.5px]"
                style={{ backgroundImage: "var(--gradient-pastel)" }}
              />
              <span>
                {profile.university} &middot; {profile.major} &apos;25
              </span>
            </p>

            <h1
              ref={headlineRef}
              className="mt-5 font-display font-semibold tracking-[-0.025em] text-foreground"
              style={{ fontSize: "clamp(2.4rem, 5.4vw, 4.1rem)", lineHeight: 1.06 }}
            >
              Halo, saya Dery Hafizh.{" "}
              <span className="italic font-medium text-accent-ink">Membangun ide</span> menjadi
              produk web yang bersih dan fungsional.
            </h1>

            <p
              data-hero-item
              className="mt-4 font-sans text-xs font-medium tracking-[0.22em] text-accent-ink sm:text-[13px]"
            >
              Web Development &nbsp;&middot;&nbsp; Data Exploration &nbsp;&middot;&nbsp; Clean
              Interfaces
            </p>

            <p
              data-hero-item
              className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {profile.heroLead}
            </p>

            <div data-hero-item className="mt-8 flex flex-wrap items-center gap-3.5">
              <a href="#proyek" className="btn-pastel">
                <span>Lihat Proyek</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#kontak" className="btn-outline">
                <span>Hubungi Saya</span>
              </a>
            </div>
          </div>

          {/* Right column: interactive real-project index card */}
          <aside
            data-hero-item
            aria-label="Ringkasan karya pilihan"
            className="lg:col-span-5 lg:mt-4"
          >
            <div className="card-pastel corner-frame p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-border pb-3.5">
                <p className="font-display text-base font-semibold tracking-tight text-foreground">
                  Karya yang Bisa Dicoba Langsung
                </p>
                <span className="font-mono text-xs text-accent-ink">
                  {String(projects.length).padStart(2, "0")} proyek
                </span>
              </div>

              <ul className="mt-3 divide-y divide-border/75">
                {projects.map((project, idx) => (
                  <li key={project.id}>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      className="group flex min-h-[56px] w-full items-center justify-between gap-3 py-3 text-left transition-colors hover:text-accent-ink"
                    >
                      <div className="flex min-w-0 items-baseline gap-3">
                        <span className="font-mono text-xs text-accent-ink">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <span className="block truncate font-display text-base font-semibold text-foreground group-hover:text-accent-ink">
                            {project.name}
                          </span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {project.category} &middot; {project.tags.slice(0, 2).join(", ")}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>

              <p className="mt-3 border-t border-border/75 pt-3 text-xs leading-relaxed text-muted-foreground">
                Klik judul di atas untuk langsung membuka detail proyek, atau gulir ke bawah untuk
                melihat semuanya.
              </p>
            </div>
          </aside>
        </div>

        {/* Scroll cue + accessible motion pause control (WCAG 2.2.2 / R-39) */}
        <div data-hero-item className="mt-10 flex items-center justify-between gap-4 sm:mt-14">
          <span className="hidden w-36 sm:block" aria-hidden="true" />
          <a
            href="#proyek"
            aria-label="Gulir ke bagian Proyek Pilihan"
            className="group inline-flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-200 hover:translate-y-0.5"
          >
            <span
              className="flex h-7 w-7 rotate-45 items-center justify-center rounded-[5px] border border-accent-ink/30 shadow-xs transition-shadow group-hover:shadow-md"
              style={{ backgroundImage: "var(--gradient-pastel)" }}
            >
              <ArrowDown className="h-3.5 w-3.5 -rotate-45 text-foreground" aria-hidden="true" />
            </span>
          </a>

          <button
            type="button"
            onClick={onToggleWaves}
            aria-pressed={wavesPaused}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-border bg-background/90 px-3 py-2 text-xs font-medium text-accent-ink transition-colors hover:border-border-strong hover:bg-surface"
          >
            {wavesPaused ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Putar Gelombang</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Jeda Gelombang</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Signature flowing 3-layer pastel SVG wave transition */}
      <div className="mt-2 sm:mt-4">
        <WaveDivider variant="hero" />
      </div>
    </section>
  );
}
