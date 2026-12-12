import { useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import { WaveDivider } from "./WaveDivider";

gsap.registerPlugin(useGSAP, SplitText);

type HeroProps = {
  onSelectProject: (projectId: string) => void;
};

export function Hero({ onSelectProject }: HeroProps) {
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
          duration: 0.8,
          ease: "power4.out",
          stagger: 0.045,
          clearProps: "transform,opacity",
        });
      }

      gsap.from("[data-hero-item]", {
        y: 20,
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
      {/* Subtle topographic contour motif echoing the layered wave identity (not a generic grid). */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 right-0 left-0 h-[360px] w-full opacity-[0.42] sm:h-[420px]"
      >
        <path
          d="M-60 220 C240 120 480 300 840 180 C1120 88 1300 200 1500 130"
          stroke="#C592C9"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <path
          d="M-60 270 C280 170 540 340 880 220 C1160 120 1320 240 1500 175"
          stroke="#9E98DC"
          strokeOpacity="0.24"
          strokeWidth="1.2"
        />
        <path
          d="M-60 320 C310 225 580 370 920 265 C1190 180 1340 280 1500 220"
          stroke="#7F98E6"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />
      </svg>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Primary editorial headline column */}
          <div className="lg:col-span-7 xl:pl-8">
            <p
              data-hero-item
              className="flex items-center gap-2.5 text-sm font-medium text-accent-ink"
            >
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rotate-45 rounded-[1.5px]"
                style={{ backgroundImage: "var(--gradient-pastel)" }}
              />
              <span>
                {profile.university} &middot; {profile.major} &apos;25
              </span>
            </p>

            <h1
              ref={headlineRef}
              className="mt-5 font-display font-bold tracking-[-0.025em] text-foreground"
              style={{ fontSize: "clamp(2.25rem, 5.2vw, 3.85rem)", lineHeight: 1.08 }}
            >
              Halo, saya Dery Hafizh.{" "}
              <span className="font-editorial font-medium italic text-accent-ink">
                Membangun ide
              </span>{" "}
              menjadi produk web yang bersih dan fungsional.
            </h1>

            <p
              data-hero-item
              className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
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

          {/* Right column: interactive real-project index card (replaces generic mockups) */}
          <aside
            data-hero-item
            aria-label="Ringkasan karya pilihan"
            className="lg:col-span-5 lg:mt-4"
          >
            <div className="card-pastel corner-frame p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-border pb-3.5">
                <p className="font-display text-sm font-semibold text-foreground">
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
                          <span className="block truncate font-display text-sm font-semibold text-foreground group-hover:text-accent-ink">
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

        {/* Interactive diamond scroll cue inspired by howardle.design */}
        <div data-hero-item className="mt-10 flex justify-center sm:mt-14">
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
        </div>
      </div>

      {/* Signature layered pastel SVG wave transition */}
      <div className="mt-4 sm:mt-6">
        <WaveDivider variant="hero" />
      </div>
    </section>
  );
}
