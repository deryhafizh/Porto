import { useRef, useState } from "react";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { profile, profileFacts, projects, skillCategories, type SkillItem } from "@/data/portfolio";
import { EdgeTitle } from "./EdgeTitle";
import { PhaseBackgroundCrystals } from "./PhaseBackgroundCrystals";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

type AboutSkillsSectionProps = {
  onInspectProject: (projectId: string) => void;
};

export function AboutSkillsSection({ onInspectProject }: AboutSkillsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const defaultSkill: SkillItem = skillCategories[0]?.items[0] ?? {
    name: "HTML",
    level: "Learning",
    note: "",
    relatedProjectIds: [],
  };
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(defaultSkill);

  useGSAP(
    () => {
      if (typeof window === "undefined") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const headings = sectionRef.current?.querySelectorAll<HTMLElement>("[data-split-heading]");
      if (!headings?.length) return;

      const splits: SplitText[] = [];
      headings.forEach((heading) => {
        const split = SplitText.create(heading, { type: "words", mask: "words", aria: "auto" });
        splits.push(split);
        gsap.from(split.words, {
          yPercent: 100,
          opacity: 0,
          duration: 0.72,
          ease: "power4.out",
          stagger: 0.04,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: heading,
            start: "top 86%",
            once: true,
          },
        });
      });

      return () => splits.forEach((s) => s.revert());
    },
    { scope: sectionRef },
  );

  const relatedProjects = projects.filter((p) => selectedSkill.relatedProjectIds.includes(p.id));

  return (
    <section
      id="tentang"
      ref={sectionRef}
      className="relative overflow-x-clip bg-background py-16 sm:py-24"
    >
      <PhaseBackgroundCrystals variant="tentang" />
      <EdgeTitle label="Tentang" />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 xl:pl-16">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column: About Me */}
          <div className="lg:col-span-5">
            <p className="editorial-kicker">03 &middot; Tentang Saya</p>
            <h2
              data-split-heading
              className="mt-2 font-display font-semibold tracking-[-0.02em] text-foreground"
              style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.5rem)", lineHeight: 1.12 }}
            >
              Belajar cepat lewat membangun{" "}
              <span className="italic font-medium text-accent-ink">hal nyata</span>
            </h2>

            <div className="mt-6 flex items-center gap-4">
              {avatarFailed ? (
                <div
                  aria-label={`Inisial ${profile.name}`}
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl font-display text-xl font-bold text-foreground"
                  style={{ backgroundImage: "var(--gradient-pastel)" }}
                >
                  DH
                </div>
              ) : (
                <img
                  src={profile.avatarUrl}
                  alt={`Foto profil ${profile.name}`}
                  width={80}
                  height={80}
                  loading="lazy"
                  onError={() => setAvatarFailed(true)}
                  className="h-20 w-20 shrink-0 rounded-2xl border border-border object-cover shadow-xs"
                />
              )}
              <div>
                <p className="font-display text-lg font-bold text-foreground">{profile.name}</p>
                <p className="text-sm text-muted-foreground">{profile.role}</p>
              </div>
            </div>

            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              {profile.aboutBio}
            </p>

            <blockquote className="mt-6 border-l-2 border-lavender pl-4 font-editorial text-lg italic leading-relaxed text-foreground">
              &ldquo;{profile.aboutPhilosophy}&rdquo;
            </blockquote>

            <dl className="mt-8 divide-y divide-border border-y border-border text-sm">
              {profileFacts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-3 gap-3 py-3">
                  <dt className="font-medium text-muted-foreground">{fact.label}</dt>
                  <dd className="col-span-2 font-medium text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right column: Interactive categorized skills with real project evidence */}
          <div id="keahlian" className="scroll-mt-24 lg:col-span-7">
            <p className="editorial-kicker">04 &middot; Keahlian &amp; Tools</p>
            <h2
              data-split-heading
              className="mt-2 font-display font-semibold tracking-[-0.02em] text-foreground"
              style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.5rem)", lineHeight: 1.12 }}
            >
              Teknologi yang saya pelajari{" "}
              <span className="italic font-medium text-accent-ink">dan pakai</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Pilih salah satu keahlian di bawah untuk melihat bagaimana saya memakainya di proyek
              nyata. Label tahap belajar ditulis apa adanya tanpa angka persentase buatan.
            </p>

            <div className="mt-7 space-y-6">
              {skillCategories.map((category) => (
                <div key={category.id}>
                  <h3 className="font-sans text-sm font-semibold tracking-wide text-accent-ink">
                    {category.title}
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {category.items.map((skill) => {
                      const active = selectedSkill.name === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedSkill(skill)}
                          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-sm transition-all duration-200 ${
                            active
                              ? "border-accent-ink/40 font-semibold text-foreground shadow-xs"
                              : "border-border bg-surface text-foreground hover:border-border-strong hover:bg-tint"
                          }`}
                          style={active ? { backgroundImage: "var(--gradient-pastel)" } : undefined}
                        >
                          <span>{skill.name}</span>
                          <span
                            className={`rounded-md px-2 py-0.5 font-mono text-[11px] ${
                              active
                                ? "bg-background/85 text-foreground"
                                : "bg-tint text-accent-ink"
                            }`}
                          >
                            {skill.level}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Evidence panel linking the selected skill to real published projects */}
            <motion.div
              key={selectedSkill.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 rounded-2xl border border-border bg-surface p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-bold text-foreground">
                  {selectedSkill.name}
                </h3>
                <span className="font-mono text-xs font-medium text-accent-ink">
                  Tahap: {selectedSkill.level}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {selectedSkill.note}
              </p>

              {relatedProjects.length > 0 && (
                <div className="mt-4 border-t border-border pt-4">
                  <p className="text-xs font-semibold text-foreground">Dipakai pada proyek:</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {relatedProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => onInspectProject(project.id)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-semibold text-accent-ink transition-colors hover:border-accent-ink hover:bg-tint"
                      >
                        <span>{project.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
