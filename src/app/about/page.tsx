import { ChartLine, Landmark, MapPin, Phone, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { ButtonLink, ButtonRow } from "@/components/common/Button";
import { Fact } from "@/components/common/Fact";
import { IconTile } from "@/components/common/IconTile";
import { LeafBackdrop, Leaves } from "@/components/common/Leaves";
import { OpeningHours } from "@/components/common/OpeningHours";
import { RichText } from "@/components/common/RichText";
import { TalkPanel } from "@/components/common/TalkPanel";
import { Lead, PageTitle, Pill, SectionTitle } from "@/components/common/Text";
import { assets, facts, type FactId } from "@/data/facts";
import { hasContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { mapHref, telHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Meet the people behind the business: insurance, mutual funds and loans for Nagpur families, with the details explained in plain words.",
  path: "/about",
});

const values = [
  {
    title: "Your needs come first",
    text: "We start with your family, your goals and what you already have. Products come after that.",
  },
  {
    title: "Plain words",
    text: "Costs, conditions and exclusions, explained clearly enough to repeat to someone at home.",
  },
  { title: "Still here afterwards", text: "{{afterSale}}" },
];

const registrations: { icon: typeof Phone; title: string; id: FactId }[] = [
  { icon: ShieldCheck, title: "Insurance", id: "irdai" },
  { icon: ChartLine, title: "Mutual funds", id: "amfi" },
  { icon: Landmark, title: "Loans", id: "lenderRole" },
];

export default function AboutPage() {
  const { founderPhoto, officePhoto } = assets;
  const showOfficePhoto = officePhoto.status !== "hidden" && officePhoto.src !== "";
  const shownRegistrations = registrations.filter((row) => facts[row.id].status !== "hidden");

  return (
    <>
      <section className="bg-mint pt-[clamp(2.25rem,4vw,3.5rem)] pb-[clamp(3.5rem,7vw,6rem)]">
        <div className="wrap grid items-center gap-[clamp(2.5rem,5vw,4.5rem)] md:grid-cols-[1.12fr_1fr]">
          <div className="flex flex-col gap-6.5">
            <Pill>About us</Pill>
            <PageTitle>A more personal approach to financial protection and planning.</PageTitle>
            <Lead>We sit down with you, talk through what you need and explain the details in plain words.</Lead>
            <ButtonRow className="pt-1.5">
              <ButtonLink href="/contact">Talk to Us</ButtonLink>
              <ButtonLink href="#office" variant="secondary">
                Visit the Office
              </ButtonLink>
            </ButtonRow>
          </div>
          <div className="relative flex justify-center rounded-4xl bg-soft px-6 pt-12">
            <LeafBackdrop columns={[2, 3, 4, 5, 6, 6]} />
            <Image
              src={founderPhoto.src}
              width={founderPhoto.width}
              height={founderPhoto.height}
              alt={founderPhoto.alt}
              preload
              sizes="(min-width: 700px) 370px, 70vw"
              className="relative aspect-5/6 w-[76%] max-w-92.5 rounded-t-3xl object-cover object-[50%_6%]"
            />
            <div className="absolute bottom-6.5 left-[clamp(0.75rem,2vw,1.75rem)] -rotate-4 animate-settle rounded-[18px] bg-white px-5.5 py-3.5 shadow-float [animation-delay:0.25s]">
              <p className="font-heading text-body leading-[1.35] font-bold text-forest">
                <Fact id="founder" />
              </p>
              <p className="text-small leading-[1.4] text-muted">Founder</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="wrap grid gap-[clamp(1.5rem,7vw,6rem)] md:grid-cols-[0.8fr_1fr]">
          <SectionTitle>
            {facts.since.status === "hidden" ? (
              "Working with Nagpur families"
            ) : (
              <>
                Working with Nagpur families since <Fact id="since" />
              </>
            )}
          </SectionTitle>
          <div className="flex flex-col gap-5.5 leading-[1.65] sm:text-[clamp(1.0625rem,1.4vw,1.1875rem)] sm:leading-[1.7]">
            <p>
              {facts.founder.text} started the business in Nagpur. Today it helps individuals and families with life,
              health and motor insurance, mutual funds and loans.
            </p>
            <p>
              You can start with a single question, such as a renewal or a first SIP. We look at what you already have
              and explain what each choice would mean.
            </p>
            {facts.founderStory.status !== "hidden" && (
              <p>
                <Fact id="founderStory" />
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="section-y relative overflow-hidden bg-forest">
        <Leaves columns={[1, 2, 3, 4]} palette="forest" className="right-0 bottom-0 size-110" />
        <div className="wrap relative flex flex-col gap-[clamp(2rem,5vw,4rem)]">
          <SectionTitle light>What matters to us</SectionTitle>
          <ul className="grid gap-[clamp(1.625rem,4vw,3.5rem)] md:grid-cols-3">
            {values
              .filter((value) => hasContent(value.text))
              .map((value) => (
                <li key={value.title} className="flex flex-col gap-3 border-t-2 border-soft pt-6">
                  <h3 className="font-heading text-[1.5625rem] leading-[1.3] font-bold tracking-[-0.02em] text-white">
                    {value.title}
                  </h3>
                  <p className="text-on-forest sm:text-body">
                    <RichText text={value.text} />
                  </p>
                </li>
              ))}
          </ul>
        </div>
      </section>

      {shownRegistrations.length > 0 && (
        <section className="section-y bg-white">
          <div className="wrap">
            <div className="flex max-w-180 flex-col gap-4.5 pb-[clamp(1.75rem,4vw,3rem)]">
              <SectionTitle>Registrations you can check</SectionTitle>
              <Lead>
                People who sell insurance or mutual funds in India need to be registered. Here are our details.
              </Lead>
            </div>
            <ul className="border-b border-line">
              {shownRegistrations.map((row) => (
                <li
                  key={row.id}
                  className="grid grid-cols-[3rem_1fr] items-center gap-x-4.5 gap-y-1 border-t border-line py-6 sm:grid-cols-[3rem_0.7fr_1.6fr] sm:gap-x-6"
                >
                  <span className="max-sm:row-span-2 max-sm:self-start">
                    <IconTile icon={row.icon} tone="soft" size="lg" />
                  </span>
                  <h3 className="font-heading text-[1.375rem] leading-[1.3] font-bold tracking-[-0.02em] text-forest">
                    {row.title}
                  </h3>
                  <p className="text-body">
                    <Fact id={row.id} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="office" className="section-y bg-mint">
        <div className="wrap grid items-center gap-[clamp(2rem,6vw,5rem)] md:grid-cols-[1.1fr_1fr]">
          {showOfficePhoto && (
            <Image
              src={officePhoto.src}
              width={officePhoto.width}
              height={officePhoto.height}
              alt={officePhoto.alt}
              sizes="(min-width: 960px) 600px, 90vw"
              className="aspect-4/3 w-full rounded-[28px] object-cover"
            />
          )}
          <div className="flex flex-col gap-5.5">
            <SectionTitle>Come and see us</SectionTitle>
            <p className="max-w-115 sm:text-lg">
              <Fact id="address" />
            </p>
            {showOfficePhoto && <OpeningHours />}
            <ButtonRow className="pt-1">
              <ButtonLink href={mapHref}>
                <MapPin size={19} aria-hidden />
                Get Directions
              </ButtonLink>
              <ButtonLink href={telHref} variant="secondary">
                <Phone size={19} aria-hidden />
                Call First
              </ButtonLink>
            </ButtonRow>
          </div>
          {!showOfficePhoto && (
            <div className="flex flex-col gap-4 rounded-4xl bg-white p-9 max-sm:px-5 max-sm:py-5.5">
              <h3 className="font-heading text-[1.375rem] leading-[1.3] font-bold tracking-[-0.02em] text-forest">
                Opening hours
              </h3>
              <OpeningHours />
            </div>
          )}
        </div>
      </section>

      <TalkPanel />
    </>
  );
}
