import type { CSSProperties } from "react";

type MoteSpec = {
  left: string;
  bottom: string;
  size: number;
  color: string;
  dur: string;
  delay: string;
  drift: string;
};

const heroMotes: readonly MoteSpec[] = [
  { left: "9%", bottom: "14%", size: 5, color: "#C592C9", dur: "11s", delay: "0s", drift: "16px" },
  {
    left: "21%",
    bottom: "22%",
    size: 4,
    color: "#9E98DC",
    dur: "13s",
    delay: "-3s",
    drift: "-14px",
  },
  {
    left: "34%",
    bottom: "10%",
    size: 6,
    color: "#7F98E6",
    dur: "10s",
    delay: "-6s",
    drift: "12px",
  },
  {
    left: "48%",
    bottom: "18%",
    size: 4,
    color: "#C592C9",
    dur: "14s",
    delay: "-2s",
    drift: "-18px",
  },
  {
    left: "63%",
    bottom: "12%",
    size: 5,
    color: "#9E98DC",
    dur: "12s",
    delay: "-7s",
    drift: "15px",
  },
  {
    left: "76%",
    bottom: "24%",
    size: 6,
    color: "#7F98E6",
    dur: "15s",
    delay: "-4s",
    drift: "-12px",
  },
  {
    left: "88%",
    bottom: "15%",
    size: 4,
    color: "#C592C9",
    dur: "11.5s",
    delay: "-8.5s",
    drift: "10px",
  },
  {
    left: "93%",
    bottom: "28%",
    size: 5,
    color: "#9E98DC",
    dur: "13.5s",
    delay: "-1.5s",
    drift: "-16px",
  },
];

const footerMotes: readonly MoteSpec[] = [
  {
    left: "12%",
    bottom: "18%",
    size: 5,
    color: "#C592C9",
    dur: "12s",
    delay: "-1s",
    drift: "14px",
  },
  {
    left: "28%",
    bottom: "12%",
    size: 4,
    color: "#9E98DC",
    dur: "10.5s",
    delay: "-5s",
    drift: "-12px",
  },
  {
    left: "46%",
    bottom: "22%",
    size: 5,
    color: "#7F98E6",
    dur: "13.5s",
    delay: "-3s",
    drift: "16px",
  },
  {
    left: "67%",
    bottom: "14%",
    size: 4,
    color: "#C592C9",
    dur: "11.5s",
    delay: "-7s",
    drift: "-14px",
  },
  {
    left: "84%",
    bottom: "20%",
    size: 5,
    color: "#7F98E6",
    dur: "14s",
    delay: "-2s",
    drift: "12px",
  },
];

// Subtle rising pastel light motes (pure CSS transform + opacity, pauses with .waves-paused).
export function PastelMotes({ variant }: { variant: "hero" | "footer" }) {
  const items = variant === "hero" ? heroMotes : footerMotes;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-52 overflow-hidden select-none"
    >
      {items.map((mote, idx) => (
        <span
          key={idx}
          className="pastel-mote absolute rounded-full"
          style={
            {
              left: mote.left,
              bottom: mote.bottom,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              backgroundColor: mote.color,
              boxShadow: `0 0 10px ${mote.color}`,
              "--mote-dur": mote.dur,
              "--mote-delay": mote.delay,
              "--mote-drift": mote.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
