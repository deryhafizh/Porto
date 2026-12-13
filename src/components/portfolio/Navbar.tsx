import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";
import { pauseSmoothScroll, resumeSmoothScroll, scrollToSection } from "@/hooks/use-smooth-scroll";
import { BrandLogo } from "./BrandLogo";

type NavbarProps = {
  activeSection: string;
};

export function Navbar({ activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    mass: 0.25,
    restDelta: 0.0005,
  });
  const progressScaleX = prefersReducedMotion ? scrollYProgress : smoothProgress;

  useEffect(() => {
    const onScroll = () => {
      const nextScrolled = window.scrollY > 18;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    pauseSmoothScroll();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      resumeSmoothScroll();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleAnchorClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    if (menuOpen) {
      setMenuOpen(false);
      window.requestAnimationFrame(() => scrollToSection(id));
    } else {
      scrollToSection(id);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        menuOpen
          ? "border-b border-border bg-background"
          : scrolled
            ? "border-b border-border/80 bg-background/88 backdrop-blur-md shadow-[0_6px_24px_-16px_rgba(158,152,220,0.45)]"
            : "border-b border-transparent bg-background/95"
      }`}
    >
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-background"
      >
        Lewati ke konten utama
      </a>

      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        {/* Brand logo + Wordmark */}
        <a
          href="#beranda"
          onClick={(e) => handleAnchorClick(e, "beranda")}
          className="group inline-flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-xl font-semibold italic tracking-[-0.015em] text-foreground transition-colors hover:text-accent-ink"
        >
          <BrandLogo size={36} className="brand-logo-mark" />
          <span>{profile.shortName}</span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-4 lg:gap-7 md:flex">
          <ul className="flex items-center gap-4 lg:gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`nav-link-line inline-flex min-h-[44px] items-center whitespace-nowrap px-1 text-sm font-medium transition-colors ${
                      isActive
                        ? "font-semibold text-accent-ink"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#kontak"
            onClick={(e) => handleAnchorClick(e, "kontak")}
            className="btn-pastel shrink-0 whitespace-nowrap !px-4 !py-2 !text-sm"
          >
            Hubungi Saya
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:border-border-strong hover:bg-surface md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            data-lenis-prevent
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-border bg-background px-5 pt-3 pb-6 shadow-lg md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleAnchorClick(e, item.id)}
                      aria-current={isActive ? "true" : undefined}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-tint font-semibold text-accent-ink"
                          : "text-foreground hover:bg-surface"
                      }`}
                    >
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 pt-3 border-t border-border">
              <a
                href="#kontak"
                onClick={(e) => handleAnchorClick(e, "kontak")}
                className="btn-pastel w-full"
              >
                Hubungi Saya
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GPU-composited spring-smoothed scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2.5px] overflow-hidden bg-transparent"
      >
        <motion.div
          data-scroll-progress-bar
          className="h-full w-full origin-left rounded-r-full"
          style={{
            scaleX: progressScaleX,
            backgroundImage: "var(--gradient-pastel)",
          }}
        />
      </div>
    </header>
  );
}
