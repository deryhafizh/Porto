import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Navbar } from "@/components/portfolio/Navbar";
import { ChapterRail } from "@/components/portfolio/ChapterRail";
import { Hero } from "@/components/portfolio/Hero";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { AboutSkillsSection } from "@/components/portfolio/AboutSkillsSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { ContactFooter } from "@/components/portfolio/ContactFooter";
import { ScrollCatCompanion } from "@/components/portfolio/ScrollCatCompanion";
import { CrystalDepthJourney } from "@/components/portfolio/CrystalDepthJourney";
import { navItems, profile, projects, skillCategories, timelineEntries } from "@/data/portfolio";

describe("Portfolio data hygiene", () => {
  it("contains zero em dash characters across all user-facing copy", () => {
    const serialized = JSON.stringify({
      profile,
      navItems,
      projects,
      skillCategories,
      timelineEntries,
    });
    expect(serialized).not.toContain("\u2014");
  });

  it("does not include the portfolio repository itself in curated projects", () => {
    const names = projects.map((p) => p.name.toLowerCase());
    expect(names).not.toContain("porto");
  });
});

describe("Navbar", () => {
  it("opens and closes the mobile menu, renders DH brand logo, and GPU scroll progress bar", () => {
    const { container } = render(<Navbar activeSection="beranda" />);
    expect(container.querySelector("[data-brand-logo]")).toBeInTheDocument();
    const progressBar = container.querySelector("[data-scroll-progress-bar]");
    expect(progressBar).toBeInTheDocument();
    expect(progressBar?.className).toContain("origin-left");

    const toggle = screen.getByRole("button", { name: /Buka menu navigasi/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById("mobile-navigation")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});

describe("ChapterRail", () => {
  it("renders all 6 chapter links with >=44px hitboxes and triggers section selection on click", () => {
    const onSelect = vi.fn();
    render(<ChapterRail activeSection="beranda" onSelectSection={onSelect} />);

    const proyekLink = screen.getByRole("link", { name: /02 Proyek/i });
    expect(proyekLink.className).toContain("min-h-[44px]");
    fireEvent.click(proyekLink);
    expect(onSelect).toHaveBeenCalledWith("proyek");

    const kontakLink = screen.getByRole("link", { name: /06 Kontak/i });
    fireEvent.click(kontakLink);
    expect(onSelect).toHaveBeenCalledWith("kontak");
  });
});

describe("Hero", () => {
  it("renders centered editorial hero, water anchor, hero shards, ripples, and micro-bubbles", () => {
    const { container } = render(<Hero />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Halo, saya Dery Hafizh/i);
    expect(screen.queryByText(/Karya yang Bisa Dicoba Langsung/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Lihat Proyek/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Hubungi Saya/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Jeda Gelombang/i })).not.toBeInTheDocument();

    expect(container.querySelector("[data-hero-water-stage]")).toBeInTheDocument();
    expect(container.querySelector("#crystal-hero-anchor")).toBeInTheDocument();
    expect(container.querySelectorAll("[data-hero-bg-shard]").length).toBe(2);
    expect(container.querySelectorAll("[data-ambient-bubble-dot]").length).toBeGreaterThanOrEqual(
      12,
    );
    expect(container.querySelectorAll("[data-water-ripple]").length).toBe(2);
    expect(container.querySelectorAll("[data-splash-drop]").length).toBeGreaterThanOrEqual(6);
  });
});

describe("CrystalDepthJourney", () => {
  it("renders full-page plunging purple crystal with anti-flash reveal wrapper and orbital bubbles", () => {
    const { container } = render(<CrystalDepthJourney />);
    expect(container.querySelector("[data-crystal-journey]")).toBeInTheDocument();
    expect(container.querySelector("[data-crystal-reveal]")).toBeInTheDocument();
    expect(container.querySelector("[data-hero-crystal]")).toBeInTheDocument();
    expect(container.querySelectorAll("[data-crystal-orbit-bubble]").length).toBe(5);
  });
});

describe("ScrollCatCompanion", () => {
  it("greets contextually when clicked", () => {
    render(<ScrollCatCompanion activeSection="proyek" />);
    const catBtn = screen.getByRole("button", { name: /Sapa kucing pendamping portofolio/i });
    fireEvent.click(catBtn);
    expect(screen.getByText(/Yuk coba Live Demo proyeknya!/i)).toBeInTheDocument();
  });
});

describe("ProjectsSection", () => {
  it("filters projects smoothly by category and opens the detail modal", async () => {
    const onOpen = vi.fn();
    const onClose = vi.fn();
    const { rerender } = render(
      <ProjectsSection
        selectedProjectId={null}
        highlightedProjectId={null}
        onOpenProject={onOpen}
        onCloseProject={onClose}
      />,
    );

    expect(screen.getByText("The Trust Trap Guardian")).toBeInTheDocument();
    expect(screen.getByText("Project-IMDB-Statistik")).toBeInTheDocument();
    expect(screen.getByText("Zeta-web-byZnt")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Python & Data" }));
    await waitFor(() => {
      expect(screen.getByText("Project-IMDB-Statistik")).toBeInTheDocument();
      expect(screen.queryByText("Zeta-web-byZnt")).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /Detail/i }));
    expect(onOpen).toHaveBeenCalledWith("imdb-statistik");

    rerender(
      <ProjectsSection
        selectedProjectId="imdb-statistik"
        highlightedProjectId={null}
        onOpenProject={onOpen}
        onCloseProject={onClose}
      />,
    );

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute("data-lenis-prevent");
    const scrollBody = dialog.querySelector("[data-modal-scroll-body]");
    expect(scrollBody).toBeInTheDocument();
    expect(scrollBody).toHaveAttribute("data-lenis-prevent");
    expect(scrollBody?.className).toContain("overflow-y-auto");
    expect(scrollBody?.className).toContain("overscroll-contain");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe("AboutSkillsSection", () => {
  it("switches selected skill, shows real project evidence, and renders phase background crystals", () => {
    const onInspect = vi.fn();
    const { container } = render(<AboutSkillsSection onInspectProject={onInspect} />);

    expect(container.querySelector('[data-phase-crystals="tentang"]')).toBeInTheDocument();
    expect(container.querySelectorAll("[data-phase-crystal]").length).toBeGreaterThanOrEqual(3);

    const pythonBtn = screen.getByRole("button", { name: /Python/i });
    fireEvent.click(pythonBtn);
    expect(pythonBtn).toHaveAttribute("aria-pressed", "true");

    const projectEvidenceBtn = screen.getByRole("button", { name: /Project-IMDB-Statistik/i });
    fireEvent.click(projectEvidenceBtn);
    expect(onInspect).toHaveBeenCalledWith("imdb-statistik");
  });
});

describe("ExperienceSection", () => {
  it("renders factual Gunadarma education timeline and phase background crystals", () => {
    const { container } = render(<ExperienceSection />);
    expect(screen.getByText("Universitas Gunadarma")).toBeInTheDocument();
    expect(screen.getByText("Pembelajaran & Proyek Mandiri")).toBeInTheDocument();
    expect(container.querySelector('[data-phase-crystals="pengalaman"]')).toBeInTheDocument();
    expect(container.querySelectorAll("[data-phase-crystal]").length).toBeGreaterThanOrEqual(3);
  });
});

describe("ContactFooter", () => {
  it("validates form, generates mailto draft, shows DH brand logo, and omits footer nav links", () => {
    const { container } = render(<ContactFooter />);

    expect(container.querySelector("[data-brand-logo]")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Jeda animasi/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /^Tentang$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /^Proyek$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /^Keahlian$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /^Pengalaman$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /^Kontak$/i })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Kembali ke atas halaman/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Siapkan Pesan/i }));
    expect(screen.getByText(/Tuliskan nama Anda minimal 2 karakter/i)).toBeInTheDocument();
    expect(screen.getByText(/Masukkan alamat email yang valid/i)).toBeInTheDocument();
    expect(screen.getByText(/Tuliskan pesan singkat minimal 10 karakter/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Nama Lengkap/i), {
      target: { value: "Budi Santoso" },
    });
    fireEvent.change(screen.getByLabelText(/Alamat Email/i), {
      target: { value: "budi@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/^Pesan$/i), {
      target: { value: "Halo Dery, tertarik berkolaborasi di proyek web kampus." },
    });

    fireEvent.click(screen.getByRole("button", { name: /Siapkan Pesan/i }));
    expect(screen.getByText(/Terima kasih, Budi Santoso/i)).toBeInTheDocument();
    const mailtoLink = screen.getByRole("link", { name: /Buka di Aplikasi Email/i });
    expect(mailtoLink.getAttribute("href")).toContain("mailto:derycikampek@gmail.com");
  });
});
