import { IconTile } from "@/components/common/IconTile";
import { RichText } from "@/components/common/RichText";
import { SectionTitle } from "@/components/common/Text";
import { expectations } from "@/data/home";

export function Expectations() {
  return (
    <section className="section-y bg-white">
      <div className="wrap flex flex-col gap-[clamp(2rem,4vw,3.25rem)]">
        <SectionTitle className="text-center">What you can expect from us</SectionTitle>
        <ul className="grid gap-5 max-sm:gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {expectations.map(({ icon, title, text }) => (
            <li
              key={title}
              className="flex flex-col gap-3 rounded-3xl border border-line bg-bg p-7 max-sm:grid max-sm:grid-cols-[3rem_1fr] max-sm:gap-x-4 max-sm:gap-y-1 max-sm:px-4.5 max-sm:py-4"
            >
              <span className="max-sm:row-span-2">
                <IconTile icon={icon} tone="soft" size="lg" />
              </span>
              <h3 className="font-heading text-h3 font-bold text-forest sm:pt-3.5">{title}</h3>
              <p className="sm:text-body sm:leading-[1.55]">
                <RichText text={text} />
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
