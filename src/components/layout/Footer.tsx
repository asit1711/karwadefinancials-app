import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Fact } from "@/components/common/Fact";
import { LogoMark } from "@/components/common/LogoMark";
import { facts } from "@/data/facts";
import { mainLinks, serviceLinks } from "@/data/navigation";
import { telHref } from "@/lib/site";

const linkClass = "flex min-h-9 items-center text-ink hover:text-forest hover:underline";

function FooterTitle({ children }: { children: ReactNode }) {
  return <h2 className="mb-2.5 font-heading leading-[1.4] font-bold text-forest">{children}</h2>;
}

function ContactRow({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <div className="flex gap-3 py-2 leading-normal">
      <Icon size={20} aria-hidden className="mt-0.5 shrink-0 text-action" />
      <div>{children}</div>
    </div>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-4">
      <LogoMark height={68} className="shrink-0" />
      <div>
        <p className="font-heading text-[1.75rem] leading-[1.2] font-extrabold tracking-[-0.03em] text-forest">
          <Fact id="brand" />
        </p>
        <p className="text-small font-medium text-action">Plan &nbsp;•&nbsp; Protect &nbsp;•&nbsp; Grow</p>
      </div>
    </div>
  );
}

export function Footer() {
  const shown = (id: keyof typeof facts) => facts[id].status !== "hidden";

  return (
    <footer className="border-t border-line bg-bg pt-[clamp(2.5rem,6vw,5rem)] pb-8">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-10 gap-y-12 max-sm:gap-x-5 max-sm:gap-y-7 lg:grid-cols-[1.5fr_0.7fr_0.9fr_1.3fr]">
          <div className="max-sm:col-span-full">
            <Logo />
          </div>
          <nav aria-label="Quick links">
            <FooterTitle>Quick links</FooterTitle>
            {mainLinks.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Services">
            <FooterTitle>Services</FooterTitle>
            {serviceLinks.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="max-sm:col-span-full">
            <FooterTitle>Contact</FooterTitle>
            <ContactRow icon={Phone}>
              <a href={telHref} className="-my-2.5 inline-block py-2.5 hover:underline">
                <Fact id="phone" />
              </a>
            </ContactRow>
            {shown("email") && (
              <ContactRow icon={Mail}>
                {facts.email.text.includes("@") ? (
                  <a href={`mailto:${facts.email.text}`} className="-my-2.5 inline-block py-2.5 break-all hover:underline">
                    <Fact id="email" />
                  </a>
                ) : (
                  <Fact id="email" />
                )}
              </ContactRow>
            )}
            {shown("address") && (
              <ContactRow icon={MapPin}>
                <Fact id="address" />
              </ContactRow>
            )}
          </div>
        </div>

        <div className="mt-[clamp(1.5rem,4vw,3rem)] flex flex-col gap-3.5 border-t border-line pt-[clamp(1.25rem,2.4vw,1.75rem)] text-small leading-[1.6] text-muted">
          <p className="max-w-220">
            <Fact id="fundNotice" /> <Fact id="insuranceNotice" /> <Fact id="loanNotice" />
          </p>
          {shown("registrationLine") && (
            <p>
              <Fact id="registrationLine" />
            </p>
          )}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 pt-1.5">
            <p>
              © {new Date().getFullYear()} {facts.businessName.text}
            </p>
            <Link href="/privacy-policy" className={linkClass}>
              Privacy Policy
            </Link>
            <Link href="/disclaimer" className={linkClass}>
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
