import type { MouseEvent } from "react";
import { chapterItems } from "@/data/portfolio";
import { scrollToSection } from "@/hooks/use-smooth-scroll";

type ChapterRailProps = {
  activeSection: string;
  onSelectSection?: (id: string) => void;
};

// Minimalist floating chapter rail on wide desktop viewports with a continuous >= 44px hitbox
// wrapping the diamond marker, chapter number, and hover label so every click lands reliably.
export function ChapterRail({ activeSection, onSelectSection }: ChapterRailProps) {
  const handleChapterClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    // Allow modified clicks (open in new tab, etc.) to keep native browser behavior.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    onSelectSection?.(id);
    scrollToSection(id);
  };

  return (
    <nav
      aria-label="Navigasi bab halaman"
      data-chapter-rail
      className="fixed top-1/2 left-3 z-40 hidden -translate-y-1/2 flex-col items-start xl:flex"
    >
      <div className="relative flex flex-col gap-0.5">
        {/* Continuous vertical hairline centered behind every diamond marker */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-5 bottom-5 left-[15.5px] w-px bg-border"
        />
        {chapterItems.map((chapter) => {
          const active = activeSection === chapter.id;
          return (
            <a
              key={chapter.id}
              href={chapter.href}
              aria-current={active ? "true" : undefined}
              aria-label={`${chapter.number} ${chapter.label}`}
              onClick={(e) => handleChapterClick(e, chapter.id)}
              className="group relative flex min-h-[44px] items-center gap-3 rounded-xl px-2.5 py-2 text-xs transition-colors hover:bg-tint/60"
            >
              <span
                aria-hidden="true"
                className={`relative z-10 h-3 w-3 shrink-0 rotate-45 rounded-[2.5px] border transition-all duration-200 ${
                  active
                    ? "scale-110 border-accent-ink shadow-[0_0_0_3px_rgba(158,152,220,0.25)]"
                    : "border-border-strong bg-background group-hover:scale-105 group-hover:border-accent-ink"
                }`}
                style={active ? { backgroundImage: "var(--gradient-pastel)" } : undefined}
              />
              <span
                className={`font-mono text-[11px] transition-colors ${
                  active
                    ? "font-semibold text-accent-ink"
                    : "text-muted-foreground group-hover:text-foreground"
                }`}
              >
                {chapter.number}
              </span>
              <span
                className={`whitespace-nowrap font-sans text-xs tracking-wide transition-all duration-200 ${
                  active
                    ? "translate-x-0 font-semibold text-foreground opacity-100"
                    : "-translate-x-1 text-muted-foreground opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                }`}
              >
                {chapter.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
