import type { CSSProperties } from "react";

import type { ProductTone } from "@/data/products";

type EditorialFrameProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: ProductTone;
  className?: string;
  style?: CSSProperties;
};

const toneClasses: Record<ProductTone, string> = {
  champagne:
    "bg-[linear-gradient(160deg,rgba(247,241,232,0.98)_0%,rgba(231,220,200,0.92)_52%,rgba(210,193,170,0.92)_100%)]",
  ink: "bg-[linear-gradient(160deg,rgba(23,22,20,0.98)_0%,rgba(48,42,38,0.94)_54%,rgba(99,87,76,0.88)_100%)] text-white",
  olive:
    "bg-[linear-gradient(160deg,rgba(89,99,79,0.98)_0%,rgba(119,128,105,0.92)_56%,rgba(216,208,186,0.86)_100%)] text-white",
  rose: "bg-[linear-gradient(160deg,rgba(241,228,220,0.98)_0%,rgba(219,188,176,0.9)_58%,rgba(160,118,103,0.88)_100%)]",
  sand: "bg-[linear-gradient(160deg,rgba(241,231,215,0.98)_0%,rgba(215,194,162,0.94)_48%,rgba(150,121,89,0.9)_100%)]",
};

export function EditorialFrame({
  eyebrow,
  title,
  description,
  tone = "champagne",
  className = "",
  style,
}: EditorialFrameProps) {
  const textTone = tone === "ink" || tone === "olive" ? "text-white/78" : "text-black/58";

  return (
    <div
      className={`relative isolate overflow-hidden rounded-[2rem] border border-black/5 shadow-soft ${toneClasses[tone]} ${className}`}
      style={style}
    >
      <div className="absolute inset-0 opacity-70">
        <div className="absolute left-[-10%] top-[8%] h-40 w-40 rounded-full bg-white/15 blur-3xl" />
        <div className="absolute right-[-8%] top-[28%] h-48 w-48 rounded-full bg-black/10 blur-3xl" />
        <div className="absolute bottom-[-14%] left-[18%] h-52 w-52 rounded-full bg-white/10 blur-3xl" />
      </div>

      <div className="editorial-grid absolute inset-0 opacity-20" />

      <div className="absolute inset-x-6 top-6 flex items-center justify-between text-[11px] uppercase tracking-[0.32em]">
        <span className={textTone}>{eyebrow ?? "Editorial Placeholder"}</span>
        <span className={textTone}>Al-Khadij</span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/30 via-black/5 to-transparent px-6 pb-6 pt-20">
        <p className="font-display text-[1.8rem] leading-none tracking-[0.02em] md:text-[2.35rem]">
          {title}
        </p>
        {description ? (
          <p className={`mt-3 max-w-xs text-sm leading-6 ${textTone}`}>{description}</p>
        ) : null}
      </div>
    </div>
  );
}
