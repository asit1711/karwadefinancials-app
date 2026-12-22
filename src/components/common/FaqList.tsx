import { Plus } from "lucide-react";
import type { Faq } from "@/data/services";
import { hasContent } from "@/lib/content";
import { RichText } from "./RichText";

type FaqListProps = { faqs: Faq[]; openFirst?: boolean; tone?: "white" | "mist" };

export function FaqList({ faqs, openFirst = false, tone = "white" }: FaqListProps) {
  return (
    <div className="flex flex-col gap-3">
      {faqs
        .filter((faq) => hasContent(faq.answer))
        .map((faq, index) => (
          <details
            key={faq.question}
            open={openFirst && index === 0}
            className={`group rounded-[20px] max-sm:rounded-2xl ${tone === "white" ? "bg-white" : "bg-mist"}`}
          >
            <summary className="flex min-h-18 list-none items-center justify-between gap-5 rounded-[inherit] px-6 py-4.5 font-heading text-lg leading-[1.4] font-bold text-forest max-sm:min-h-16 max-sm:px-5 max-sm:py-3.5">
              {faq.question}
              <span
                className={`flex size-9 shrink-0 items-center justify-center rounded-full text-action transition-transform duration-200 group-open:rotate-45 ${tone === "white" ? "bg-mint" : "bg-white"}`}
              >
                <Plus size={20} aria-hidden />
              </span>
            </summary>
            <p className="pr-[clamp(1.25rem,5vw,4.5rem)] pb-6 pl-6 sm:text-body max-sm:pb-4.5 max-sm:pl-5">
              <RichText text={faq.answer} />
            </p>
          </details>
        ))}
    </div>
  );
}
