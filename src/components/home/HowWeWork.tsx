import { ButtonLink, ButtonRow } from "@/components/common/Button";
import { Leaves } from "@/components/common/Leaves";
import { RichText } from "@/components/common/RichText";
import { Pill, SectionTitle } from "@/components/common/Text";
import { steps } from "@/data/home";

export function HowWeWork() {
  return (
    <section className="section-y relative overflow-hidden bg-forest">
      <Leaves columns={[4, 3, 2, 1]} palette="forest" className="bottom-0 left-0 size-110" />
      <div className="wrap relative grid gap-x-[clamp(2.5rem,7vw,6rem)] gap-y-8 md:grid-cols-2 md:grid-rows-[auto_1fr]">
        <div className="flex flex-col gap-5.5">
          <Pill tone="forest">How we work</Pill>
          <SectionTitle light>A clear path from first call to follow-up</SectionTitle>
        </div>
        <ol className="relative md:col-start-2 md:row-span-2 md:row-start-1">
          <li aria-hidden className="absolute top-6.5 bottom-17.5 left-[1.5625rem] w-0.5 bg-white/20">
            <span className="line-fill block size-full bg-soft" />
          </li>
          {steps.map(({ icon: Icon, title, text }) => (
            <li key={title} className="relative flex gap-6 pb-11 last:pb-0 max-sm:pb-6.5">
              <span className="flex size-13 shrink-0 items-center justify-center rounded-full bg-soft text-forest">
                <Icon size={23} aria-hidden />
              </span>
              <div className="flex flex-col gap-1.5 pt-2.25">
                <h3 className="font-heading text-[1.4375rem] leading-[1.35] font-bold tracking-[-0.02em] text-white">
                  {title}
                </h3>
                <p className="text-on-forest sm:text-body sm:leading-[1.55]">
                  <RichText text={text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
        <ButtonRow className="self-start">
          <ButtonLink href="/contact" variant="light">
            Talk to Us
          </ButtonLink>
        </ButtonRow>
      </div>
    </section>
  );
}
