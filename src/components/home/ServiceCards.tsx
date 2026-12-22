import { RichText } from "@/components/common/RichText";
import { Pill, SectionTitle } from "@/components/common/Text";
import { TextLink } from "@/components/common/TextLink";
import { ServiceVisual } from "@/components/services/visuals";
import { services, type Service } from "@/data/services";

function ServiceCard({ service, wide = false }: { service: Service; wide?: boolean }) {
  const visualHeight = wide
    ? service.key === "funds"
      ? "min-h-70 max-sm:min-h-59"
      : "min-h-70 max-sm:min-h-52"
    : "min-h-58 max-sm:min-h-44";
  return (
    <article
      className={`group flex flex-col overflow-clip rounded-3xl bg-mist ${wide ? "lg:grid lg:grid-cols-2" : ""}`}
    >
      <div className={`relative overflow-hidden bg-sage ${visualHeight} ${wide ? "lg:order-last" : ""}`}>
        <ServiceVisual service={service.key} />
      </div>
      <div
        className={`flex flex-1 flex-col gap-3 p-7 max-sm:gap-1.5 max-sm:px-5.5 max-sm:pt-5 max-sm:pb-3 ${wide ? "lg:justify-end" : ""}`}
      >
        <h3 className="font-heading text-2xl leading-[1.3] font-bold tracking-[-0.02em] text-forest">
          <RichText text={service.displayName ?? service.name} />
        </h3>
        <p className="sm:text-body sm:leading-[1.55]">{service.cardText}</p>
        <div className={wide ? "mt-auto lg:mt-0" : "mt-auto"}>
          <TextLink href={`/services/${service.slug}`} label={`Learn more about ${service.name.toLowerCase()}`}>
            Learn More
          </TextLink>
        </div>
      </div>
    </article>
  );
}

export function ServiceCards() {
  return (
    <section id="services" className="bg-white pb-[clamp(2.375rem,8vw,7rem)]">
      <div className="wrap">
        <div className="flex flex-col items-center gap-4.5 pb-[clamp(2rem,4vw,3.25rem)] text-center">
          <Pill tone="mint">Our services</Pill>
          <SectionTitle>Cover, savings and loans in one place</SectionTitle>
        </div>
        <div className="flex flex-col gap-5 max-sm:gap-3.5">
          <div className="grid gap-5 max-sm:gap-3.5 sm:grid-cols-2 sm:max-md:*:last:col-span-full md:grid-cols-3">
            {services.slice(0, 3).map((service) => (
              <ServiceCard key={service.key} service={service} />
            ))}
          </div>
          <div className="grid gap-5 max-sm:gap-3.5 sm:grid-cols-2">
            {services.slice(3).map((service) => (
              <ServiceCard key={service.key} service={service} wide />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
