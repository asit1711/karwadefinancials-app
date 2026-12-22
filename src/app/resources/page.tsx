import { ArrowUpRight } from "lucide-react";
import { FaqList } from "@/components/common/FaqList";
import { IconTile } from "@/components/common/IconTile";
import { TalkPanel } from "@/components/common/TalkPanel";
import { Lead, PageTitle, Pill, SectionTitle } from "@/components/common/Text";
import { glossary, officialPlaces, topics } from "@/data/resources";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Resources",
  description:
    "Clear answers to common questions about insurance, mutual funds and loans, a short glossary and links to India's official regulators.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <>
      <section className="bg-mint pt-[clamp(2.25rem,4.4vw,4rem)] pb-[clamp(3rem,6vw,5rem)]">
        <div className="wrap">
          <div className="flex max-w-215 flex-col gap-6">
            <Pill>Resources</Pill>
            <PageTitle>Clear answers to common questions</PageTitle>
            <Lead>
              Insurance, mutual funds and loans, without the jargon. Pick a topic or read straight through.
            </Lead>
          </div>
          <nav aria-label="Topics" className="pt-[clamp(1.75rem,3.4vw,3rem)]">
            <ul className="grid gap-3 max-sm:gap-2.5 sm:grid-cols-2 sm:max-md:*:last:col-span-full md:grid-cols-5">
              {topics.map((topic) => (
                <li key={topic.id}>
                  <a
                    href={`#${topic.id}`}
                    className="flex h-full flex-col gap-6.5 rounded-[22px] bg-white p-5 text-forest transition-colors duration-200 hover:bg-sage max-sm:flex-row max-sm:items-center max-sm:gap-3.5 max-sm:px-4 max-sm:py-3"
                  >
                    <IconTile icon={topic.icon} tone="forest" />
                    <span className="font-heading text-lg leading-[1.3] font-bold tracking-[-0.015em]">
                      {topic.title}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="wrap flex flex-col gap-[clamp(2.75rem,6vw,5.25rem)]">
          {topics.map((topic, index) => (
            <section
              key={topic.id}
              id={topic.id}
              aria-labelledby={`${topic.id}-title`}
              className="grid scroll-mt-7 items-start gap-x-[clamp(2rem,6vw,5.5rem)] gap-y-5 md:grid-cols-[0.6fr_1fr]"
            >
              <h2
                id={`${topic.id}-title`}
                className="font-heading text-[clamp(1.6875rem,2.8vw,2.25rem)] leading-[1.2] font-bold tracking-[-0.03em] text-forest"
              >
                {topic.title}
              </h2>
              <FaqList faqs={topic.faqs} openFirst={index === 0} tone="mist" />
            </section>
          ))}
        </div>
      </section>

      <section className="section-y bg-mint">
        <div className="wrap">
          <SectionTitle className="pb-[clamp(1.5rem,3.4vw,2.75rem)]">Words you&apos;ll come across</SectionTitle>
          <dl className="grid grid-cols-2 gap-x-[clamp(1.25rem,3vw,2.5rem)] md:grid-cols-4">
            {glossary.map(({ term, meaning }) => (
              <div
                key={term}
                className="flex flex-col gap-1.5 border-t border-[#bfd8bf] pt-5 pb-6.5 max-sm:pt-3.5 max-sm:pb-4.5"
              >
                <dt className="font-heading text-[1.1875rem] leading-[1.35] font-bold tracking-[-0.015em] text-forest">
                  {term}
                </dt>
                <dd className="leading-normal">{meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-y bg-forest">
        <div className="wrap">
          <div className="flex max-w-190 flex-col gap-4.5 pb-[clamp(1.75rem,4vw,3.25rem)]">
            <SectionTitle light>Official places to check</SectionTitle>
            <Lead light>You can look up the rules, check a registration or make a complaint with the regulators.</Lead>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {officialPlaces.map((place) => (
              <div
                key={place.title}
                className="flex flex-col gap-2 rounded-3xl bg-forest-soft p-7.5 max-sm:px-5 max-sm:py-5.5"
              >
                <h3 className="font-heading text-2xl leading-[1.3] font-bold tracking-[-0.02em] text-white">
                  {place.title}
                </h3>
                <p className="text-on-forest sm:text-body">{place.text}</p>
                <ul className="mt-auto pt-3.5">
                  {place.links.map((link) => (
                    <li key={link.href} className="border-t border-white/20">
                      <a
                        href={link.href}
                        className="flex min-h-13 items-center justify-between gap-3 font-semibold text-white hover:underline"
                      >
                        {link.label}
                        <ArrowUpRight size={19} aria-hidden className="shrink-0 text-soft" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TalkPanel title="Didn't find your question?" />
    </>
  );
}
