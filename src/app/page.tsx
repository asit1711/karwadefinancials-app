import { FaqList } from "@/components/common/FaqList";
import { Fact } from "@/components/common/Fact";
import { TalkPanel } from "@/components/common/TalkPanel";
import { SectionTitle } from "@/components/common/Text";
import { TextLink } from "@/components/common/TextLink";
import { Expectations } from "@/components/home/Expectations";
import { FounderPreview } from "@/components/home/FounderPreview";
import { Hero } from "@/components/home/Hero";
import { HowWeWork } from "@/components/home/HowWeWork";
import { PartnerStrip } from "@/components/home/PartnerStrip";
import { ServiceCards } from "@/components/home/ServiceCards";
import { BusinessData } from "@/components/layout/BusinessData";
import { homeFaqs } from "@/data/home";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Insurance, Mutual Funds and Loans",
  description:
    "Life, health and motor insurance, mutual funds and loans for individuals and families in Nagpur, explained in plain words before you decide.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <BusinessData />
      <Hero />
      <PartnerStrip />
      <section className="section-y bg-white">
        <p className="wrap max-w-235 text-center font-heading text-statement font-semibold text-balance text-forest">
          <Fact id="businessName" /> helps individuals and families in Nagpur with insurance, mutual funds and loans.
        </p>
      </section>
      <ServiceCards />
      <FounderPreview />
      <HowWeWork />
      <Expectations />
      <section className="section-y bg-mint">
        <div className="wrap grid items-start gap-[clamp(2rem,7vw,6rem)] md:grid-cols-[0.72fr_1fr]">
          <div className="flex flex-col gap-5">
            <SectionTitle>Questions people often ask</SectionTitle>
            <TextLink href="/resources">See all questions</TextLink>
          </div>
          <FaqList faqs={homeFaqs} openFirst />
        </div>
      </section>
      <TalkPanel />
    </>
  );
}
