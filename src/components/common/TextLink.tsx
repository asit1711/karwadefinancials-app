import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type TextLinkProps = { href: string; label?: string; children: ReactNode };

/** A text link with an arrow. `label` gives screen readers a fuller name. */
export function TextLink({ href, label, children }: TextLinkProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex min-h-11 items-center gap-2 self-start font-semibold text-action hover:text-forest hover:underline"
    >
      {children}
      <ArrowRight size={18} aria-hidden />
    </Link>
  );
}
