import { Check } from "lucide-react";
import { Fact } from "@/components/common/Fact";
import { RichText } from "@/components/common/RichText";
import { Lead, PageTitle, Pill } from "@/components/common/Text";
import { facts } from "@/data/facts";
import type { LegalBlock, LegalDocument } from "@/data/legal";
import { hasContent } from "@/lib/content";

const slug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z]+/g, "-")
    .replace(/^-|-$/g, "");

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") {
    return hasContent(block) ? (
      <p>
        <RichText text={block} />
      </p>
    ) : null;
  }
  return (
    <ul className="flex list-disc flex-col gap-2 pl-5.5">
      {block
        .filter((item) => hasContent(item))
        .map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
    </ul>
  );
}

export function LegalPage({ document }: { document: LegalDocument }) {
  // A section is left out when every detail in it has been hidden.
  const sections = document.sections.filter((section) =>
    section.blocks.some((block) => (typeof block === "string" ? hasContent(block) : block.some(hasContent))),
  );
  return (
    <>
      <section className="bg-mint pt-[clamp(2.25rem,4.4vw,4rem)] pb-[clamp(3rem,6vw,5rem)]">
        <div className="wrap grid items-end gap-[clamp(2rem,5vw,4.5rem)] md:grid-cols-[1fr_0.8fr]">
          <div className="flex flex-col gap-5.5">
            <Pill>{document.name}</Pill>
            <PageTitle>{document.title}</PageTitle>
            <Lead>{document.lead}</Lead>
            {(facts.legalDate.status !== "hidden" || facts.legalReview.status !== "hidden") && (
              <p className="text-small text-muted">
                <RichText text="Last updated: {{legalDate}}." /> <Fact id="legalReview" />
              </p>
            )}
          </div>
          <div className="rounded-[26px] bg-white px-7.5 py-7 max-sm:px-5 max-sm:py-5.5">
            <h2 className="mb-2 font-heading text-h3 font-bold text-forest">In short</h2>
            <ul>
              {document.inShort.map((point) => (
                <li key={point} className="flex gap-3 py-2.75 leading-normal">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-mint text-action">
                    <Check size={15} strokeWidth={3} aria-hidden />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="wrap grid items-start gap-[clamp(1.75rem,6vw,5.5rem)] md:grid-cols-[0.42fr_1fr]">
          <nav aria-label="On this page" className="sticky top-26 flex flex-col max-md:hidden">
            <h2 className="pb-2 font-heading font-bold text-forest">On this page</h2>
            {sections.map((section) => (
              <a
                key={section.title}
                href={`#${slug(section.title)}`}
                className="flex min-h-10 items-center hover:text-forest hover:underline"
              >
                {section.title}
              </a>
            ))}
          </nav>
          <div className="flex max-w-180 flex-col gap-[clamp(2rem,3.6vw,3rem)]">
            {sections.map((section) => (
              <section
                key={section.title}
                id={slug(section.title)}
                className="flex scroll-mt-7 flex-col gap-3 text-body leading-[1.65]"
              >
                <h2 className="font-heading text-[1.5625rem] leading-[1.3] font-bold tracking-[-0.025em] text-forest">
                  {section.title}
                </h2>
                {section.blocks.map((block, index) => (
                  <Block key={index} block={block} />
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
