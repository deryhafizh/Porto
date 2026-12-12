import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, CheckCircle2, Code2, ExternalLink, Info, X } from "lucide-react";
import { projects, type ProjectCategory, type ProjectItem } from "@/data/portfolio";
import { EdgeTitle } from "./EdgeTitle";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

type FilterValue = "Semua" | ProjectCategory;
const filters: readonly FilterValue[] = ["Semua", "Web App", "Python & Data"];

type ProjectsSectionProps = {
  selectedProjectId: string | null;
  highlightedProjectId: string | null;
  onOpenProject: (id: string) => void;
  onCloseProject: () => void;
};

function ProjectCard({
  project,
  index,
  featuredLayout,
  highlighted,
  onOpenDetail,
}: {
  project: ProjectItem;
  index: number;
  featuredLayout: boolean;
  highlighted: boolean;
  onOpenDetail: (id: string) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const tiltCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rotX = gsap.quickTo(el, "rotateX", { duration: 0.4, ease: "power3.out" });
    const rotY = gsap.quickTo(el, "rotateY", { duration: 0.4, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rotX(-ny * 4.5);
      rotY(nx * 4.5);
    };

    const onLeave = () => {
      rotX(0);
      rotY(0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    tiltCleanupRef.current = () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.set(el, { clearProps: "transform" });
    };

    return () => {
      tiltCleanupRef.current?.();
    };
  }, []);

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, delay: index * 0.055, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformPerspective: 900, transformStyle: "preserve-3d" }}
      className={`card-pastel corner-frame group flex flex-col overflow-hidden ${
        featuredLayout ? "md:col-span-2 lg:grid lg:grid-cols-12" : ""
      } ${highlighted ? "ring-2 ring-accent-ink ring-offset-2 ring-offset-surface" : ""}`}
    >
      {/* Thumbnail preview with subtle clip-path reveal */}
      <div className={`relative overflow-hidden bg-tint ${featuredLayout ? "lg:col-span-7" : ""}`}>
        <motion.div
          initial={{ clipPath: "inset(0 0 10% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.45, delay: index * 0.055, ease: [0.16, 1, 0.3, 1] }}
          className="aspect-[16/10] w-full overflow-hidden"
        >
          <motion.img
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.55, delay: index * 0.055, ease: [0.16, 1, 0.3, 1] }}
            src={project.image}
            alt={project.imageAlt}
            width={1024}
            height={640}
            loading={featuredLayout ? "eager" : "lazy"}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </motion.div>
        <span className="absolute top-3 left-3 rounded-lg border border-border bg-background/95 px-2.5 py-1 font-mono text-xs font-medium text-accent-ink shadow-xs">
          {project.category} &middot; {project.year}
        </span>
      </div>

      {/* Card body */}
      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
          featuredLayout ? "lg:col-span-5" : ""
        }`}
      >
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-[-0.015em] text-foreground sm:text-[1.65rem]">
            {project.name}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-accent-ink">{project.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Teknologi yang digunakan">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-lg bg-tint px-2.5 py-1 font-mono text-xs font-medium text-accent-ink"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-border pt-5">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pastel !px-4 !py-2 !text-sm"
          >
            <span>Live Demo</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline !px-3.5 !py-2 !text-sm"
          >
            <Code2 className="h-4 w-4" aria-hidden="true" />
            <span>Source Code</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenDetail(project.id)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-accent-ink transition-colors hover:bg-tint"
          >
            <Info className="h-4 w-4" aria-hidden="true" />
            <span>Detail</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectModal({ project, onClose }: { project: ProjectItem | null; onClose: () => void }) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      prevFocus?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-foreground/45 p-4 backdrop-blur-xs sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-background p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-medium text-accent-ink">
                  {project.category} &middot; {project.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-foreground"
                >
                  {project.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{project.tagline}</p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Tutup detail proyek"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:border-border-strong hover:bg-surface"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-border bg-tint">
              <img
                src={project.image}
                alt={project.imageAlt}
                width={1024}
                height={640}
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-foreground sm:text-base">
              {project.description}
            </p>

            <div className="mt-5">
              <h4 className="font-display text-sm font-semibold text-foreground">
                Hal Utama yang Dibangun
              </h4>
              <ul className="mt-2.5 space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-tint px-2.5 py-1 font-mono text-xs font-medium text-accent-ink"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pastel"
              >
                <span>Buka Live Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>Lihat Source Code</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ProjectsSection({
  selectedProjectId,
  highlightedProjectId,
  onOpenProject,
  onCloseProject,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("Semua");
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (typeof window === "undefined" || !headingRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const split = SplitText.create(headingRef.current, {
        type: "words",
        mask: "words",
        aria: "auto",
      });

      gsap.from(split.words, {
        yPercent: 100,
        opacity: 0,
        duration: 0.75,
        ease: "power4.out",
        stagger: 0.04,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 86%",
          once: true,
        },
      });

      return () => split.revert();
    },
    { scope: sectionRef },
  );

  const visibleProjects =
    activeFilter === "Semua" ? projects : projects.filter((p) => p.category === activeFilter);

  const selectedProject = selectedProjectId
    ? (projects.find((p) => p.id === selectedProjectId) ?? null)
    : null;

  return (
    <section
      id="proyek"
      ref={sectionRef}
      className="relative overflow-x-clip bg-surface py-16 sm:py-24"
    >
      <EdgeTitle label="Proyek" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8 xl:pl-16">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="editorial-kicker">02 &middot; Proyek Pilihan</p>
            <h2
              ref={headingRef}
              className="mt-2 font-display font-semibold tracking-[-0.02em] text-foreground"
              style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.75rem)", lineHeight: 1.1 }}
            >
              Karya nyata yang sudah saya{" "}
              <span className="italic font-medium text-accent-ink">bangun</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Setiap kartu memuat tangkapan layar aplikasi aslinya beserta tautan demo dan kode
              sumber yang bisa langsung Anda periksa.
            </p>
          </div>

          {/* Interactive Motion category filter */}
          <div
            role="group"
            aria-label="Filter kategori proyek"
            className="inline-flex shrink-0 flex-nowrap items-center gap-1 rounded-2xl border border-border bg-background p-1.5 shadow-xs self-start"
          >
            {filters.map((filter) => {
              const pressed = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative min-h-[44px] whitespace-nowrap rounded-xl px-3 py-2 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                    pressed
                      ? "font-semibold text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {pressed && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 rounded-xl"
                      style={{ backgroundImage: "var(--gradient-pastel)" }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Smooth orchestrated grid transition across filter categories */}
        <AnimatePresence mode="wait" onExitComplete={() => ScrollTrigger.refresh()}>
          {visibleProjects.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 rounded-2xl border border-border bg-background p-10 text-center"
            >
              <p className="font-display text-lg font-semibold text-foreground">
                Belum ada proyek pada kategori ini
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Coba pilih kategori lain untuk melihat proyek yang tersedia.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter("Semua")}
                className="btn-outline mt-5"
              >
                Tampilkan Semua Proyek
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8"
            >
              {visibleProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  featuredLayout={activeFilter === "Semua" && index === 0}
                  highlighted={highlightedProjectId === project.id}
                  onOpenDetail={onOpenProject}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ProjectModal project={selectedProject} onClose={onCloseProject} />
    </section>
  );
}
