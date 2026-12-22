import type { ReactNode } from "react";

export function Pill({ children, tone = "white" }: { children: ReactNode; tone?: "white" | "mint" | "forest" }) {
  const tones = {
    white: "bg-white text-action",
    mint: "bg-mint text-action",
    forest: "bg-white/15 text-white",
  };
  return (
    <p className={`w-fit rounded-full px-4 py-2 text-small leading-[1.3] font-semibold ${tones[tone]}`}>{children}</p>
  );
}

type HeadingProps = { children: ReactNode; className?: string; light?: boolean };

export function PageTitle({ children, className = "" }: HeadingProps) {
  return (
    <h1 className={`font-heading text-h1 font-bold text-balance text-forest md:text-h1-wide ${className}`}>{children}</h1>
  );
}

export function SectionTitle({ children, className = "", light = false }: HeadingProps) {
  return (
    <h2 className={`font-heading text-h2 font-bold text-balance ${light ? "text-white" : "text-forest"} ${className}`}>
      {children}
    </h2>
  );
}

export function Lead({ children, className = "", light = false }: HeadingProps) {
  return (
    <p className={`text-pretty sm:text-lead ${light ? "text-on-forest" : ""} ${className || "max-w-155"}`}>{children}</p>
  );
}
