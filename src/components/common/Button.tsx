import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full text-base font-semibold whitespace-nowrap transition-colors duration-200";

const sizes = { md: "min-h-13 px-6.5", sm: "min-h-11.5 px-5.5" };

const variants = {
  primary: "bg-action text-white hover:bg-forest",
  secondary: "border border-[#c9dbc9] bg-white text-forest hover:bg-sage",
  light: "bg-white text-forest hover:bg-sage",
  outline: "border border-white/45 text-white hover:bg-white/15",
};

export type ButtonVariant = keyof typeof variants;

type ButtonStyle = { variant?: ButtonVariant; size?: keyof typeof sizes; className?: string };

export function buttonClass({ variant = "primary", size = "md", className = "" }: ButtonStyle = {}) {
  return `${base} ${sizes[size]} ${variants[variant]} ${className}`;
}

type ButtonLinkProps = ButtonStyle & { href: string; children: ReactNode };

/** A link that looks like a button. Phone, WhatsApp and map links use a plain anchor. */
export function ButtonLink({ href, children, ...style }: ButtonLinkProps) {
  const classes = buttonClass(style);
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

/** Buttons sit side by side, and stack full width on phones. */
export function ButtonRow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`flex flex-wrap gap-3 max-sm:*:w-full ${className}`}>{children}</div>;
}
