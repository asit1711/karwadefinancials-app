import { MessageCircle, Phone, Send } from "lucide-react";
import Link from "next/link";
import { buttonClass } from "@/components/common/Button";
import { telHref, whatsappHref } from "@/lib/site";

const dockItem =
  "flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full text-small font-semibold transition-colors duration-200 max-xs:[&_svg]:hidden";

/** WhatsApp button on wide screens; a Call, WhatsApp and Enquire bar on phones and tablets. */
export function ContactDock() {
  return (
    <>
      {/* Left out beside the enquiry form, which it would cover. WhatsApp is already on that page. */}
      <aside
        aria-label="WhatsApp"
        className="appear-on-scroll sticky bottom-0 z-10 hidden h-0 md:block [body:has(#enquiry)_&]:hidden"
      >
        <a
          href={whatsappHref()}
          className={buttonClass({ className: "absolute right-7 bottom-7 shadow-[0_14px_34px_rgb(23_61_43/0.32)]" })}
        >
          <MessageCircle size={20} aria-hidden />
          WhatsApp
        </a>
      </aside>
      <nav
        aria-label="Quick contact"
        className="appear-on-scroll sticky bottom-0 z-10 flex gap-2 border-t border-line bg-white px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:hidden"
      >
        <a href={telHref} className={`${dockItem} bg-mint text-forest hover:bg-sage`}>
          <Phone size={18} aria-hidden />
          Call
        </a>
        <a href={whatsappHref()} className={`${dockItem} bg-action text-white hover:bg-forest`}>
          <MessageCircle size={18} aria-hidden />
          WhatsApp
        </a>
        <Link href="/contact#enquiry" className={`${dockItem} bg-mint text-forest hover:bg-sage`}>
          <Send size={18} aria-hidden />
          Enquire
        </Link>
      </nav>
    </>
  );
}
