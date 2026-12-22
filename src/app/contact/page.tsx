import { ArrowRight, Lock, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { ButtonLink, ButtonRow } from "@/components/common/Button";
import { Fact } from "@/components/common/Fact";
import { IconTile } from "@/components/common/IconTile";
import { Leaves } from "@/components/common/Leaves";
import { OpeningHours } from "@/components/common/OpeningHours";
import { StepRow } from "@/components/common/StepRow";
import { Lead, Pill, SectionTitle } from "@/components/common/Text";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import type { FactId } from "@/data/facts";
import { isMailConfigured } from "@/lib/mailer";
import { pageMetadata } from "@/lib/metadata";
import { mapHref, telHref, whatsappHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Call, send a WhatsApp message or fill in a short form to ask about insurance, mutual funds or loans in Nagpur.",
  path: "/contact",
});

const ways: { icon: LucideIcon; title: string; detail: FactId; href: string }[] = [
  { icon: MessageCircle, title: "WhatsApp", detail: "whatsapp", href: whatsappHref() },
  { icon: Phone, title: "Call", detail: "phone", href: telHref },
  { icon: MapPin, title: "Visit", detail: "addressShort", href: "#visit" },
];

const nextSteps = [
  { title: "We get in touch", text: "By phone, WhatsApp or email, whichever you chose. {{replyTime}}" },
  { title: "We ask a few questions", text: "What you need, who it is for and what you already have in place." },
  { title: "You decide what happens next", text: "You can take your time, and {{firstFree}}." },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-mint pt-[clamp(2.25rem,4.4vw,4rem)] pb-[clamp(2.375rem,8vw,7rem)]">
        <div className="wrap grid items-start gap-[clamp(2.25rem,6vw,5.5rem)] md:grid-cols-[0.86fr_1fr]">
          <div className="flex flex-col gap-6 md:sticky md:top-26">
            <Pill>Contact</Pill>
            <h1 className="font-heading text-[clamp(2.875rem,6vw,5.25rem)] leading-none font-bold tracking-[-0.05em] text-forest">
              Let&apos;s talk.
            </h1>
            <Lead>Call, send a message or fill in the form. Someone in Nagpur will get back to you.</Lead>
            <ul className="flex flex-col gap-3 pt-3">
              {ways.map((way) => (
                <li key={way.title}>
                  <a
                    href={way.href}
                    className="flex items-center gap-4 rounded-[22px] bg-white px-5 py-4.5 text-forest transition-colors duration-200 hover:bg-sage"
                  >
                    <IconTile icon={way.icon} tone="forest" size="lg" />
                    <span className="flex flex-1 flex-col gap-0.5">
                      <span className="font-heading text-lg leading-[1.35] font-bold">{way.title}</span>
                      <span className="leading-[1.45] text-ink">
                        <Fact id={way.detail} />
                      </span>
                    </span>
                    <ArrowRight size={20} aria-hidden className="shrink-0 text-action" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="flex gap-3.5 pt-1.5">
              <Lock size={21} aria-hidden className="mt-0.5 shrink-0 text-action" />
              We never ask for Aadhaar, PAN or bank details through this website.
            </p>
          </div>
          <div
            id="enquiry"
            className="scroll-mt-5 rounded-4xl bg-white p-9 shadow-[0_28px_64px_rgb(23_61_43/0.13)] max-sm:px-5 max-sm:py-5.5"
          >
            <EnquiryForm connected={isMailConfigured()} whatsappHref={whatsappHref()} telHref={telHref} />
          </div>
        </div>
      </section>

      <section className="section-y bg-forest">
        <div className="wrap flex flex-col gap-[clamp(2rem,4.4vw,3.75rem)]">
          <SectionTitle light>What happens after you get in touch</SectionTitle>
          <StepRow steps={nextSteps} dark />
        </div>
      </section>

      <section id="visit" className="section-y bg-white">
        <div className="wrap grid gap-5 md:grid-cols-[1.35fr_1fr]">
          <div className="relative flex flex-col justify-between gap-12 rounded-4xl bg-soft p-10 max-sm:gap-8 max-sm:px-5 max-sm:py-5.5 sm:min-h-95">
            <div className="absolute inset-0 overflow-hidden rounded-4xl max-sm:hidden">
              <Leaves columns={[1, 2, 3]} palette="soft" className="right-0 bottom-0 size-75" />
            </div>
            <div className="relative flex max-w-115 flex-col gap-5">
              <SectionTitle>Visit the office</SectionTitle>
              <p className="font-heading leading-normal font-semibold sm:text-[1.3125rem] text-forest">
                <Fact id="address" />
              </p>
            </div>
            <ButtonRow className="relative">
              <ButtonLink href={mapHref}>
                <MapPin size={19} aria-hidden />
                Open in Google Maps
              </ButtonLink>
            </ButtonRow>
          </div>
          <div className="flex flex-col gap-5.5 rounded-4xl bg-mist p-10 max-sm:px-5 max-sm:py-5.5">
            <h2 className="font-heading text-[1.625rem] leading-[1.3] font-bold tracking-[-0.02em] text-forest">
              Opening hours
            </h2>
            <OpeningHours />
            <p className="mt-auto">Please call before you set off, so someone is free to see you.</p>
          </div>
        </div>
      </section>
    </>
  );
}
