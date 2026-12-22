import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, ButtonRow } from "@/components/common/Button";
import { LeafMark } from "@/components/common/LeafMark";
import { Lead, PageTitle } from "@/components/common/Text";
import { serviceLinks } from "@/data/navigation";

export const metadata: Metadata = { title: "Page not found" };

const four = "font-heading text-[clamp(9.375rem,27vw,20.625rem)] leading-[0.8] font-extrabold tracking-[-0.06em] text-forest";

export default function NotFound() {
  return (
    <section className="bg-mint pt-[clamp(3.5rem,7vw,6.5rem)] pb-[clamp(2.375rem,8vw,7rem)]">
      <div className="wrap flex flex-col items-center gap-[clamp(2.25rem,4.4vw,3.75rem)] text-center">
        <div aria-hidden className="flex animate-settle items-center justify-center gap-[clamp(0.375rem,1.4vw,1.25rem)]">
          <span className={four}>4</span>
          <LeafMark className="w-[clamp(6.75rem,19vw,14.75rem)] shrink-0" />
          <span className={four}>4</span>
        </div>
        <div className="flex flex-col items-center gap-5">
          <PageTitle>We can&apos;t find that page</PageTitle>
          <Lead>It may have moved, or the link may be old. These should get you back on track.</Lead>
        </div>
        <ButtonRow className="justify-center self-stretch">
          <ButtonLink href="/">Back to Home</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Talk to Us
          </ButtonLink>
        </ButtonRow>
        <nav aria-label="Popular pages" className="w-full pt-[clamp(0.5rem,2vw,1.5rem)]">
          <ul className="grid gap-3 max-sm:gap-2.5 sm:grid-cols-2 sm:max-md:*:last:col-span-full md:grid-cols-5">
            {serviceLinks.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="flex min-h-16 items-center justify-center gap-3 rounded-[20px] bg-white px-3.5 py-2 font-semibold text-forest transition-colors duration-200 hover:bg-sage"
                >
                  <Icon size={21} aria-hidden className="shrink-0 text-action" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
