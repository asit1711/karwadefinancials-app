import Image from "next/image";
import { partners } from "@/data/partners";

function LogoRow({ copy = false }: { copy?: boolean }) {
  return (
    <ul
      aria-hidden={copy || undefined}
      className={`flex min-w-full animate-marquee group-hover:[animation-play-state:paused] shrink-0 items-center justify-around gap-16 pr-16 max-sm:gap-11 max-sm:pr-11 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0 ${copy ? "motion-reduce:hidden" : ""}`}
    >
      {partners.map(({ name, src, width, height, display }) => (
        <li key={name} className="shrink-0">
          <Image
            src={src}
            alt={copy ? "" : name}
            width={width}
            height={height}
            loading="eager"
            unoptimized
            className="w-auto max-w-none"
            style={{ height: display }}
          />
        </li>
      ))}
    </ul>
  );
}

/** Company logos that move without a break. The second row is a copy, so the loop has no visible seam. */
export function PartnerStrip() {
  return (
    <section aria-label="Brands we work with" className="border-b border-line bg-white py-[clamp(2rem,4vw,3.25rem)]">
      <div className="wrap">
        <div className="group overflow-hidden mask-x-from-92% mask-x-to-100% motion-reduce:mask-none">
          <div className="flex">
            <LogoRow />
            <LogoRow copy />
          </div>
        </div>
      </div>
    </section>
  );
}
