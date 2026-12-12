import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { AboutSkillsSection } from "@/components/portfolio/AboutSkillsSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { ContactFooter } from "@/components/portfolio/ContactFooter";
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
  it("opens and closes the mobile menu with button click and Escape key", () => {
    render(<Navbar activeSection="beranda" />);
    const toggle = screen.getByRole("button", { name: /Buka menu navigasi/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById("mobile-navigation")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});

describe("Hero", () => {
  it("omits the scroll diamond and pause buttons and quick-opens project details", () => {
    const onSelect = vi.fn();
    render(<Hero onSelectProject={onSelect} />);

    expect(screen.queryByRole("button", { name: /Jeda Gelombang/i })).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /Gulir ke bagian Proyek Pilihan/i }),
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /The Trust Trap Guardian/i }));
    expect(onSelect).toHaveBeenCalledWith("trust-trap-guardian");
  });
});

describe("ProjectsSection", () => {
  it("filters projects by category and opens the detail modal", () => {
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
    expect(screen.getByText("Project-IMDB-Statistik")).toBeInTheDocument();
    expect(screen.queryByText("Zeta-web-byZnt")).not.toBeInTheDocument();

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

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe("AboutSkillsSection", () => {
  it("switches selected skill and shows linked real project evidence", () => {
    const onInspect = vi.fn();
    render(<AboutSkillsSection onInspectProject={onInspect} />);

    const pythonBtn = screen.getByRole("button", { name: /Python/i });
    fireEvent.click(pythonBtn);
    expect(pythonBtn).toHaveAttribute("aria-pressed", "true");

    const projectEvidenceBtn = screen.getByRole("button", { name: /Project-IMDB-Statistik/i });
    fireEvent.click(projectEvidenceBtn);
    expect(onInspect).toHaveBeenCalledWith("imdb-statistik");
  });
});

describe("ExperienceSection", () => {
  it("renders factual Gunadarma education and independent builds timeline", () => {
    render(<ExperienceSection />);
    expect(screen.getByText("Universitas Gunadarma")).toBeInTheDocument();
    expect(screen.getByText("Pembelajaran & Proyek Mandiri")).toBeInTheDocument();
  });
});

describe("ContactFooter", () => {
  it("validates empty form fields and generates a mailto draft on valid submit", () => {
    render(<ContactFooter />);

    fireEvent.click(screen.getByRole("button", { name: /Siapkan Pesan/i }));
    expect(screen.getByText(/Tuliskan nama Anda minimal 2 karakter/i)).toBeInTheDocument();
    expect(screen.getByText(/Masukkan alamat email yang valid/i)).toBeInTheDocument();
    expect(screen.getByText(/Tuliskan pesan singkat minimal 10 karakter/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Nama Lengkap/i), { target: { value: "Budi Santoso" } });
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

  it("toggles discreet animation pause control inside the footer", () => {
    const onToggle = vi.fn();
    const { rerender } = render(<ContactFooter wavesPaused={false} onToggleWaves={onToggle} />);

    const pauseBtn = screen.getByRole("button", { name: /Jeda animasi/i });
    expect(pauseBtn).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(pauseBtn);
    expect(onToggle).toHaveBeenCalledTimes(1);

    rerender(<ContactFooter wavesPaused={true} onToggleWaves={onToggle} />);
    expect(screen.getByRole("button", { name: /Putar animasi/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
});
