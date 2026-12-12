import { chapterItems } from "@/data/portfolio";

type ChapterRailProps = {
  activeSection: string;
};

// Minimalist floating chapter rail on wide desktop viewports (inspired by howardle.design's left margin anchor nav).
export function ChapterRail({ activeSection }: ChapterRailProps) {
  return (
    <nav
      aria-label="Navigasi bab halaman"
      className="fixed top-1/2 left-5 z-40 hidden -translate-y-1/2 xl:flex flex-col items-start gap-2"
    >
      <div className="relative flex flex-col gap-1.5 pl-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 bottom-3 left-[4.5px] w-px bg-border"
        />
        {chapterItems.map((chapter) => {
          const active = activeSection === chapter.id;
          return (
            <a
              key={chapter.id}
              href={chapter.href}
              aria-current={active ? "true" : undefined}
              className="group relative flex min-h-[36px] items-center gap-2.5 py-1 text-xs transition-colors"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-6 h-2.5 w-2.5 rotate-45 rounded-[2px] border transition-all duration-200 ${
                  active
                    ? "scale-110 border-accent-ink shadow-[0_0_0_3px_rgba(158,152,220,0.22)]"
                    : "border-border-strong bg-background group-hover:border-accent-ink"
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
                className={`font-sans text-xs tracking-wide transition-all duration-200 ${
                  active
                    ? "font-semibold text-foreground opacity-100 translate-x-0"
                    : "text-muted-foreground opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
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
