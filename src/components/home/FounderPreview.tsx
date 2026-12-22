import Image from "next/image";
import { ButtonLink, ButtonRow } from "@/components/common/Button";
import { Fact } from "@/components/common/Fact";
import { Pill, SectionTitle } from "@/components/common/Text";
import { assets, facts } from "@/data/facts";

export function FounderPreview() {
  const photo = assets.founderPhoto;
  return (
    <section className="section-y bg-mint">
      <div className="wrap grid items-center gap-[clamp(2.25rem,7vw,6rem)] sm:grid-cols-[0.6fr_1fr]">
        <Image
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          sizes="(min-width: 1280px) 430px, (min-width: 700px) 35vw, 90vw"
          className="aspect-5/6 w-full rounded-[28px] object-cover object-[50%_6%] max-sm:aspect-6/5"
        />
        <div className="flex flex-col gap-6">
          <Pill>About us</Pill>
          <SectionTitle>
            Meet <Fact id="founder" />
          </SectionTitle>
          <p className="max-w-150 leading-[1.65] sm:text-lead sm:leading-[1.65]">
            {facts.founder.text} founded the business in Nagpur
            {facts.since.status !== "hidden" && (
              <>
                {" "}
                in <Fact id="since" />
              </>
            )}
            . Today it helps individuals and families with insurance, mutual funds and loans, and takes the time to
            explain the details before you decide.
          </p>
          <ButtonRow className="pt-1.5">
            <ButtonLink href="/about" variant="secondary">
              Know More About Us
            </ButtonLink>
          </ButtonRow>
        </div>
      </div>
    </section>
  );
}
