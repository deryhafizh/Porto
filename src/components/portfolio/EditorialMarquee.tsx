import { profile } from "@/data/portfolio";

const marqueeEntries = [
  profile.name,
  `${profile.university} '25`,
  "React & TypeScript",
  "Python & Streamlit",
  "HTML & CSS",
  "Terbuka untuk Kolaborasi",
] as const;

function MarqueeChunk({ hidden = false }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-8 pr-8">
      {marqueeEntries.map((item, idx) => (
        <div key={item} className="flex shrink-0 items-center gap-8">
          <span
            className={
              idx % 2 === 0
                ? "font-display text-lg font-medium italic tracking-tight text-foreground sm:text-xl"
                : "font-sans text-sm font-medium tracking-[0.12em] text-accent-ink"
            }
          >
            {item}
          </span>
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 shrink-0 rotate-45 rounded-[1.5px]"
            style={{ backgroundImage: "var(--gradient-pastel)" }}
          />
        </div>
      ))}
    </div>
  );
}

// Smooth editorial marquee strip above the Footer wave (pauses on hover, focus, or reduced motion).
export function EditorialMarquee() {
  return (
    <div
      aria-label="Ringkasan profil dan fokus teknologi"
      className="marquee-wrap relative overflow-hidden border-y border-border/80 bg-surface py-4 select-none"
    >
      <div className="marquee-track relative z-10 flex w-max items-center">
        <MarqueeChunk />
        <MarqueeChunk hidden />
      </div>
    </div>
  );
}
