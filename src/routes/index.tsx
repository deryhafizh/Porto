import { useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { Navbar } from "@/components/portfolio/Navbar";
import { ChapterRail } from "@/components/portfolio/ChapterRail";
import { RingCursor } from "@/components/portfolio/RingCursor";
import { Hero } from "@/components/portfolio/Hero";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { AboutSkillsSection } from "@/components/portfolio/AboutSkillsSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { ContactFooter } from "@/components/portfolio/ContactFooter";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { chapterItems } from "@/data/portfolio";

const title = "Dery Hafizh Latief | Portofolio Web & Informatika";
const description =
  "Portofolio pribadi Dery Hafizh Latief, mahasiswa Informatika Universitas Gunadarma angkatan 2025. Memuat proyek pilihan, keahlian, pendidikan, dan kontak kolaborasi.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeSection, setActiveSection] = useState("beranda");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [highlightedProjectId, setHighlightedProjectId] = useState<string | null>(null);
  const [wavesPaused, setWavesPaused] = useState(false);

  useSmoothScroll();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateActive = () => {
      const offset = 160;
      let current = "beranda";
      for (const { id } of chapterItems) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const handleInspectProject = useCallback((projectId: string) => {
    setHighlightedProjectId(projectId);
    const projectsEl = document.getElementById("proyek");
    projectsEl?.scrollIntoView({ behavior: "smooth", block: "start" });
    setSelectedProjectId(projectId);
    window.setTimeout(() => {
      setHighlightedProjectId((curr) => (curr === projectId ? null : curr));
    }, 2800);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen bg-background text-foreground ${wavesPaused ? "waves-paused" : ""}`}
      >
        <Navbar activeSection={activeSection} />
        <ChapterRail activeSection={activeSection} />
        <RingCursor />

        <main id="konten-utama">
          <Hero onSelectProject={handleInspectProject} />
          <ProjectsSection
            selectedProjectId={selectedProjectId}
            highlightedProjectId={highlightedProjectId}
            onOpenProject={setSelectedProjectId}
            onCloseProject={() => setSelectedProjectId(null)}
          />
          <AboutSkillsSection onInspectProject={handleInspectProject} />
          <ExperienceSection />
          <ContactFooter
            wavesPaused={wavesPaused}
            onToggleWaves={() => setWavesPaused((paused) => !paused)}
          />
        </main>
      </div>
    </MotionConfig>
  );
}
