import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { ButtonLink, ButtonRow } from "@/components/common/Button";
import { IconTile } from "@/components/common/IconTile";
import { LeafBackdrop, Leaves } from "@/components/common/Leaves";
import { RichText } from "@/components/common/RichText";
import { TalkPanel } from "@/components/common/TalkPanel";
import { Lead, PageTitle, Pill, SectionTitle } from "@/components/common/Text";
import { TextLink } from "@/components/common/TextLink";
import { ServiceVisual } from "@/components/services/visuals";
import { serviceLinks } from "@/data/navigation";
import { notSureMessage, services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { whatsappHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Life, health and motor insurance, mutual funds and loans in Nagpur. Start with what's on your mind and find the page that fits.",
  path: "/services",
});

const approach = [
  {
    title: "The small print comes first",
    text: "We go through costs, limits and exclusions before you decide anything.",
  },
  {
    title: "Someone else has the final say",
    text: "Insurers decide claims, lenders decide loans and markets move on their own. We never promise a result.",
  },
  { title: "No is a fine answer", text: "Take your time, compare elsewhere or leave it for now." },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-mint pt-[clamp(2.25rem,4vw,3.5rem)] pb-[clamp(3.5rem,7vw,6rem)]">
        <div className="wrap grid items-center gap-[clamp(2.25rem,5vw,4.5rem)] md:grid-cols-[0.95fr_1fr]">
          <div className="flex flex-col gap-6.5">
            <Pill>Our services</Pill>
            <PageTitle>Start with what&apos;s on your mind</PageTitle>
            <Lead>You don&apos;t need to know the name of a product. Pick the line that sounds most like you.</Lead>
            <ButtonRow className="pt-1.5">
              <ButtonLink href="/contact">Talk to Us</ButtonLink>
              <ButtonLink href={whatsappHref(notSureMessage)} variant="secondary">
                <MessageCircle size={20} aria-hidden />
                I&apos;m Not Sure Yet
              </ButtonLink>
            </ButtonRow>
          </div>
          <div className="relative rounded-4xl bg-soft px-9 py-11 max-xl:py-13 max-md:px-12 max-md:py-16 max-sm:px-4 max-sm:pt-11 max-sm:pb-18">
            <LeafBackdrop />
            <ul className="relative flex animate-settle flex-col gap-2.5">
              {services.map((service) => (
                <li key={service.key}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="flex min-h-21 items-center gap-4 rounded-[22px] bg-white py-3.5 pr-5 pl-4 text-forest shadow-[0_10px_26px_rgb(23_61_43/0.1)] transition-colors duration-200 hover:bg-sage"
                  >
                    <IconTile
                      icon={serviceLinks.find((link) => link.key === service.key)!.icon}
                      tone="forest"
                      size="lg"
                    />
                    <span className="flex flex-1 flex-col gap-0.75">
                      <span className="font-heading text-lg leading-[1.3] font-bold tracking-[-0.015em]">
                        {service.situation}
                      </span>
                      <span className="text-small leading-[1.4] font-semibold text-action">{service.name}</span>
                    </span>
                    <ArrowRight size={20} aria-hidden className="shrink-0 text-action" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="wrap">
          <SectionTitle className="pb-[clamp(1.75rem,4vw,3.25rem)]">What we can help you with</SectionTitle>
          <div className="flex flex-col gap-5 max-sm:gap-3.5">
            {services.map((service) => (
              <article
                key={service.key}
                className="group grid overflow-clip rounded-4xl bg-mist md:grid-cols-[0.92fr_1fr]"
              >
                <div
                  className={`relative min-h-78 overflow-hidden bg-sage max-md:min-h-70 ${service.key === "funds" ? "max-sm:min-h-65.5" : "max-sm:min-h-59"}`}
                >
                  <ServiceVisual service={service.key} detailed />
                </div>
                <div className="flex flex-col justify-center gap-4 px-[clamp(1.5rem,4vw,3.5rem)] py-10 max-sm:gap-3 max-sm:px-5.5 max-sm:pt-6 max-sm:pb-4">
                  <h2 className="font-heading text-[clamp(1.625rem,2.6vw,2.125rem)] leading-[1.2] font-bold tracking-[-0.03em] text-forest">
                    <RichText text={service.displayName ?? service.name} />
                  </h2>
                  <p className="sm:text-body">{service.summary}</p>
                  <ul className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line bg-white px-3.5 py-1.75 text-small leading-[1.35] text-forest"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <TextLink href={`/services/${service.slug}`}>{service.linkLabel}</TextLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y relative overflow-hidden bg-forest">
        <Leaves columns={[1, 2, 3, 4]} palette="forest" className="right-0 bottom-0 size-110" />
        <div className="wrap relative flex flex-col gap-[clamp(2rem,5vw,4rem)]">
          <SectionTitle light className="max-w-190">
            The same approach, whichever you choose
          </SectionTitle>
          <ul className="grid gap-[clamp(1.625rem,4vw,3.5rem)] md:grid-cols-3">
            {approach.map((item) => (
              <li key={item.title} className="flex flex-col gap-3 border-t-2 border-soft pt-6">
                <h3 className="font-heading text-2xl leading-[1.3] font-bold tracking-[-0.02em] text-white">
                  {item.title}
                </h3>
                <p className="text-on-forest sm:text-body">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TalkPanel title="Not sure which one you need?" whatsappMessage={notSureMessage} />
    </>
  );
}
