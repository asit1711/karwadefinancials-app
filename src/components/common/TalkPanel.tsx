import { MessageCircle, Phone, Send } from "lucide-react";
import { telHref, whatsappHref } from "@/lib/site";
import { ButtonLink, ButtonRow } from "./Button";
import { Leaves } from "./Leaves";

type TalkPanelProps = { title?: string; whatsappMessage?: string };

/** The closing invitation on almost every page. */
export function TalkPanel({
  title = "Let's start a conversation about your financial goals.",
  whatsappMessage,
}: TalkPanelProps) {
  return (
    <section className="section-y bg-white">
      <div className="relative mx-auto w-[min(82.5rem,100%-2rem)] overflow-hidden rounded-4xl bg-forest px-[clamp(1.5rem,5vw,4rem)] py-[clamp(4rem,8vw,7rem)]">
        <Leaves columns={[1, 2, 3, 4]} palette="panel" className="right-0 bottom-0 size-100" />
        <Leaves columns={[1, 2, 3, 4]} palette="panel" flip className="bottom-0 left-0 size-100 max-md:hidden" />
        <div className="relative flex flex-col items-center gap-9 text-center">
          <h2 className="max-w-205 font-heading text-[clamp(2.0625rem,4.4vw,3.75rem)] leading-[1.12] font-bold tracking-[-0.035em] text-balance text-white">
            {title}
          </h2>
          <ButtonRow className="justify-center max-sm:self-stretch">
            <ButtonLink href={whatsappHref(whatsappMessage)} variant="light">
              <MessageCircle size={20} aria-hidden />
              WhatsApp
            </ButtonLink>
            <ButtonLink href={telHref} variant="outline">
              <Phone size={19} aria-hidden />
              Call
            </ButtonLink>
            <ButtonLink href="/contact#enquiry" variant="outline">
              <Send size={19} aria-hidden />
              Send an Enquiry
            </ButtonLink>
          </ButtonRow>
        </div>
      </div>
    </section>
  );
}
