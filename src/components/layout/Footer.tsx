import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Fact } from "@/components/common/Fact";
import { assets, facts } from "@/data/facts";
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
  const { logo } = assets;
  if (logo.src) {
    return (
      <Image
        src={logo.src}
        width={logo.width}
        height={logo.height}
        alt={logo.alt}
        sizes="400px"
        className="h-auto w-full max-w-100 object-contain"
      />
    );
  }
  if (logo.status === "hidden") {
    return (
      <p className="font-heading text-2xl font-extrabold tracking-[-0.03em] text-forest">
        <Fact id="brand" />
      </p>
    );
  }
  return (
    <div className="flex aspect-12/5 w-full max-w-100 items-center justify-center rounded-[20px] border-[1.5px] border-dashed border-leaf bg-white text-center font-semibold text-muted max-sm:aspect-3/1">
      Full Kfinsure logo goes here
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
                  <a href={`mailto:${facts.email.text}`} className="break-all hover:underline">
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
