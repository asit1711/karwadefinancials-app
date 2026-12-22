import { CalendarClock, MapPin, Sprout, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { ButtonLink, ButtonRow } from "@/components/common/Button";
import { Fact } from "@/components/common/Fact";
import { IconTile } from "@/components/common/IconTile";
import { LeafBackdrop } from "@/components/common/Leaves";
import { Lead, Pill } from "@/components/common/Text";
import { facts } from "@/data/facts";
import { planRows } from "@/data/home";
import { serviceLinks } from "@/data/navigation";

function FloatingCard({
  icon,
  title,
  className,
  children,
}: {
  icon: LucideIcon;
  title: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`absolute flex animate-settle items-center gap-3 rounded-[18px] bg-white py-3.5 pr-5 pl-3.5 shadow-float ${className}`}
    >
      <IconTile icon={icon} tone="forest" size="sm" />
      <div>
        <p className="font-heading text-small leading-[1.35] font-bold text-forest">{title}</p>
        <p className="text-sm leading-[1.35] text-muted">{children}</p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="bg-mint pt-[clamp(2.25rem,4vw,3.5rem)] pb-[clamp(4rem,7vw,6rem)]">
      <div className="wrap grid items-center gap-[clamp(2.75rem,5vw,4rem)] md:grid-cols-[1.08fr_1fr]">
        <div className="flex flex-col gap-6.5">
          <Pill>Plan &nbsp;•&nbsp; Protect &nbsp;•&nbsp; Grow</Pill>
          <h1 className="font-heading text-[clamp(1.625rem,8.2vw,3.625rem)] leading-[1.12] font-bold tracking-[-0.04em] text-forest md:text-[min(3.625rem,4.2vw)]">
            <span className="block">Plan Today. </span>
            <span className="block">Protect Tomorrow. </span>
            <span className="block">Grow with Confidence.</span>
          </h1>
          <Lead className="max-w-130">
            Insurance and financial solutions to help you protect your family, prepare for the unexpected and work
            towards your goals.
          </Lead>
          <ButtonRow className="pt-1.5">
            <ButtonLink href="/contact">Talk to Us</ButtonLink>
            <ButtonLink href="#services" variant="secondary">
              Explore Our Services
            </ButtonLink>
          </ButtonRow>
        </div>

        <div className="relative rounded-4xl bg-soft px-19 pt-26 pb-25 max-xl:px-10 max-md:px-19 max-sm:px-4 max-sm:pt-22.5 max-sm:pb-22">
          <LeafBackdrop />
          <div className="relative animate-settle rounded-3xl bg-white px-6 pt-6 pb-2.5 shadow-card">
            <div className="flex items-center justify-between pb-4.5">
              <h2 className="font-heading text-h3 font-bold text-forest">Your family&apos;s plan</h2>
              <Sprout size={24} aria-hidden className="text-green" />
            </div>
            <ul>
              {planRows.map((row) => (
                <li
                  key={row.key}
                  className="flex items-center gap-3.5 border-t border-line py-3.75 max-sm:py-2.75"
                >
                  <IconTile icon={serviceLinks.find((link) => link.key === row.key)!.icon} />
                  <div>
                    <p className="font-heading leading-[1.35] font-bold text-forest">{row.title}</p>
                    <p className="text-small leading-[1.4] text-muted">{row.question}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <FloatingCard
            icon={CalendarClock}
            title="Renewal coming up"
            className="top-6.5 -left-3.5 -rotate-5 [animation-delay:0.25s] max-sm:left-3.5"
          >
            Motor insurance
          </FloatingCard>
          <FloatingCard
            icon={MapPin}
            title="Nagpur"
            className="-right-2.5 bottom-7 rotate-5 [animation-delay:0.4s] max-sm:right-3.5 max-sm:bottom-3.5"
          >
            {facts.since.status === "hidden" ? (
              "Mount Road, Sadar"
            ) : (
              <>
                Since <Fact id="since" />
              </>
            )}
          </FloatingCard>
        </div>
      </div>
    </section>
  );
}
