import type { ReactNode } from "react";
import { LeafBackdrop } from "@/components/common/Leaves";

type ExplorerCardProps = { title: string; above?: ReactNode; children: ReactNode };

/** The white card on a leafy panel at the top of every service page. */
export function ExplorerCard({ title, above, children }: ExplorerCardProps) {
  return (
    <div
      className={`relative rounded-4xl bg-soft px-12 pb-16 max-xl:px-9 max-xl:pb-13 max-md:px-12 max-md:pb-16 max-sm:px-4 max-sm:pb-18 ${above ? "pt-11 max-xl:pt-9 max-sm:pt-8" : "pt-16 max-xl:pt-13 max-md:pt-16 max-sm:pt-11"}`}
    >
      <LeafBackdrop />
      {above}
      <div className="relative flex animate-settle flex-col gap-5.5 rounded-[26px] bg-white p-7 shadow-card max-sm:p-4.5">
        <h2 className="font-heading text-[1.375rem] leading-[1.3] font-bold tracking-[-0.02em] text-forest">{title}</h2>
        {children}
      </div>
    </div>
  );
}
