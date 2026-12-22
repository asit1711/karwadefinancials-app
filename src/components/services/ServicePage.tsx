import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink, ButtonRow } from "@/components/common/Button";
import { FaqList } from "@/components/common/FaqList";
import { IconTile } from "@/components/common/IconTile";
import { Leaves } from "@/components/common/Leaves";
import { RichText } from "@/components/common/RichText";
import { StepRow } from "@/components/common/StepRow";
import { TalkPanel } from "@/components/common/TalkPanel";
import { Lead, PageTitle, SectionTitle } from "@/components/common/Text";
import { serviceLinks, type ServiceKey } from "@/data/navigation";
import type { Service } from "@/data/services";
import { hasContent } from "@/lib/content";
import { whatsappHref } from "@/lib/site";
import { FundsExplorer } from "./explorers/FundsExplorer";
import { HealthExplorer } from "./explorers/HealthExplorer";
import { LifeExplorer } from "./explorers/LifeExplorer";
import { LoansExplorer } from "./explorers/LoansExplorer";
import { MotorExplorer } from "./explorers/MotorExplorer";

const explorers: Record<ServiceKey, ReactNode> = {
  life: <LifeExplorer />,
  health: <HealthExplorer />,
  motor: <MotorExplorer />,
  funds: <FundsExplorer />,
  loans: <LoansExplorer />,
};

/** The layout shared by all five service pages. */
export function ServicePage({ service }: { service: Service }) {
  return (
    <>
      <section className="bg-mint pt-[clamp(1.75rem,3.4vw,3rem)] pb-[clamp(3.5rem,7vw,6rem)]">
        <div className="wrap grid items-center gap-[clamp(2.5rem,5vw,4.5rem)] md:grid-cols-[1.04fr_1fr]">
          <div className="flex flex-col gap-6">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2.5">
                <li>
                  <Link
                    href="/services"
                    className="inline-flex min-h-11 items-center font-semibold text-action hover:underline"
                  >
                    Services
                  </Link>
                </li>
                <li aria-hidden className="text-muted">
                  /
                </li>
                <li aria-current="page">{service.name}</li>
              </ol>
            </nav>
            <PageTitle>{service.title}</PageTitle>
            <Lead>{service.lead}</Lead>
            <ButtonRow className="pt-1.5">
              <ButtonLink href="/contact">Talk to Us</ButtonLink>
              <ButtonLink href={whatsappHref(service.whatsappMessage)} variant="secondary">
                <MessageCircle size={20} aria-hidden />
                Ask on WhatsApp
              </ButtonLink>
            </ButtonRow>
          </div>
          {explorers[service.key]}
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="wrap">
          <p className="mx-auto max-w-245 text-center font-heading text-statement font-semibold text-balance text-forest">
            {service.definition}
          </p>
          <div className="pt-[clamp(2.75rem,7vw,6rem)]">
            <h2 className="mb-[clamp(1.25rem,2.6vw,2.125rem)] font-heading text-[clamp(1.5rem,2.2vw,1.875rem)] leading-tight font-bold tracking-[-0.025em] text-forest">
              {service.audienceTitle}
            </h2>
            <ul className="grid gap-7 max-sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {service.audience
                .filter((item) => hasContent(item.title))
                .map((item) => (
                  <li key={item.title} className="flex flex-col gap-2.5 border-t-2 border-soft pt-5.5">
                    <h3 className="font-heading text-h3 font-bold text-forest">
                      <RichText text={item.title} />
                    </h3>
                    <p className="sm:text-body">{item.text}</p>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-y bg-mint">
        <div className="wrap">
          <div className="flex max-w-190 flex-col gap-4.5 pb-[clamp(1.75rem,4vw,3.25rem)]">
            <SectionTitle>What to check before you choose</SectionTitle>
            <Lead>{service.checksLead}</Lead>
          </div>
          <ul className="grid gap-px overflow-clip rounded-4xl bg-[#d5e3d4] sm:grid-cols-2 md:grid-cols-3">
            {service.checks.map((check) => (
              <li key={check.title} className="flex flex-col gap-3 bg-white p-8 max-sm:p-5.5">
                <div className="flex items-center gap-3.5">
                  <IconTile icon={check.icon} />
                  <h3 className="font-heading text-[1.375rem] leading-[1.3] font-bold tracking-[-0.02em] text-forest">
                    {check.title}
                  </h3>
                </div>
                <p className="sm:text-body">{check.text}</p>
                <p className="mt-auto pt-2.5 leading-normal font-semibold text-action">Ask: {check.ask}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y relative overflow-hidden bg-forest">
        <Leaves columns={[4, 3, 2, 1]} palette="forest" className="bottom-0 left-0 size-110 max-md:hidden" />
        <div className="wrap relative grid gap-[clamp(2rem,5vw,4.5rem)] md:grid-cols-[0.62fr_1fr]">
          <div className="flex flex-col gap-5">
            <SectionTitle light>{service.guide.title}</SectionTitle>
            <p className="text-on-forest sm:text-body">
              <RichText text={service.guide.note} />
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {service.guide.columns.map((column) => (
              <div
                key={column.title}
                className="flex flex-col gap-2 rounded-3xl bg-forest-soft p-7.5 max-sm:px-5 max-sm:py-5.5"
              >
                <h3 className="font-heading text-2xl leading-[1.3] font-bold tracking-[-0.02em] text-white">
                  {column.title}
                </h3>
                <p className="text-on-forest sm:text-body">{column.subtitle}</p>
                <ol className="mt-3.5 flex flex-col gap-4">
                  {column.steps
                    .filter((step) => hasContent(step))
                    .map((step, index) => (
                      <li key={step} className="flex gap-3.5 leading-normal text-white">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-soft text-small font-bold text-forest">
                          {index + 1}
                        </span>
                        <span className="pt-0.5">
                          <RichText text={step} />
                        </span>
                      </li>
                    ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="wrap flex flex-col gap-[clamp(2rem,4.4vw,3.75rem)]">
          <SectionTitle>How an enquiry works</SectionTitle>
          <StepRow steps={service.enquirySteps} />
        </div>
      </section>

      <section className="section-y bg-mint">
        <div className="wrap">
          <div className="grid items-start gap-[clamp(2rem,7vw,6rem)] md:grid-cols-[0.72fr_1fr]">
            <SectionTitle>{service.faqTitle}</SectionTitle>
            <FaqList faqs={service.faqs} openFirst />
          </div>
          <div className="mt-[clamp(2.25rem,5vw,4.5rem)] grid items-start gap-x-[clamp(2rem,7vw,6rem)] gap-y-5 border-t border-[#c5dcc5] pt-[clamp(1.75rem,3.4vw,3rem)] md:grid-cols-[0.72fr_1fr]">
            <h2 className="font-heading text-h3 font-bold text-forest">Please note</h2>
            <div className="flex flex-col gap-2.5 leading-[1.6]">
              {service.role
                .filter((text) => hasContent(text))
                .map((text) => (
                  <p key={text}>
                    <RichText text={text} />
                  </p>
                ))}
            </div>
            <h2 className="pt-4 font-heading text-h3 font-bold text-forest">Other services</h2>
            <ul className="grid gap-3 pt-1.5 sm:grid-cols-2">
              {serviceLinks
                .filter((link) => link.key !== service.key)
                .map(({ href, label, icon: Icon }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="flex min-h-14 items-center gap-3 rounded-[18px] bg-white px-4.5 py-2 font-semibold text-forest transition-colors duration-200 hover:bg-sage"
                    >
                      <Icon size={21} aria-hidden className="shrink-0 text-action" />
                      <span className="flex-1">{label}</span>
                      <ArrowRight size={18} aria-hidden className="shrink-0 text-action" />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>

      <TalkPanel title={service.talkTitle} whatsappMessage={service.whatsappMessage} />
    </>
  );
}
