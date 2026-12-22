"use client";

import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode } from "react";
import { buttonClass } from "@/components/common/Button";
import { mainLinks, serviceLinks } from "@/data/navigation";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export function Header({ brand }: { brand: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<"none" | "services" | "menu">("none");
  const headerRef = useRef<HTMLElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => setOpen("none");

  useEffect(() => {
    if (open === "none") return;
    const closeOutside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen("none");
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  function closeOnEscape(event: KeyboardEvent) {
    if (event.key !== "Escape" || open === "none") return;
    (open === "menu" ? menuButton : servicesButton).current?.focus();
    close();
  }

  function closeOnLeave(event: FocusEvent) {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) close();
  }

  const navItem =
    "flex min-h-11 items-center rounded-full px-4.5 font-medium text-forest transition-colors duration-200 hover:bg-white";

  return (
    <header ref={headerRef} onKeyDown={closeOnEscape} onBlur={closeOnLeave} className="sticky top-0 z-20 bg-mint">
      <div className="wrap flex items-center justify-between gap-6 py-3.5">
        <Link
          href="/"
          onClick={close}
          className="inline-flex min-h-11 items-center gap-2.75 font-heading text-[1.3125rem] font-extrabold tracking-[-0.03em] whitespace-nowrap text-forest"
        >
          {brand}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 md:flex">
          {mainLinks.map((link) => {
            const active = isActive(pathname, link.href);
            if (link.href !== "/services") {
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  aria-current={active ? "page" : undefined}
                  className={`${navItem} ${active ? "bg-white" : ""}`}
                >
                  {link.label}
                </Link>
              );
            }
            return (
              <div key={link.href} className="relative">
                <button
                  ref={servicesButton}
                  type="button"
                  aria-expanded={open === "services"}
                  aria-controls="services-menu"
                  onClick={() => setOpen(open === "services" ? "none" : "services")}
                  className={`${navItem} gap-1.5 pr-3.5 ${active ? "bg-white" : ""}`}
                >
                  Services
                  <ChevronDown
                    size={18}
                    aria-hidden
                    className={`transition-transform duration-200 ${open === "services" ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  id="services-menu"
                  hidden={open !== "services"}
                  className="absolute top-13.5 left-0 w-65 rounded-[22px] bg-white p-2.5 shadow-[0_20px_50px_rgb(23_61_43/0.18)]"
                >
                  <ul>
                    {serviceLinks.map(({ href, label, icon: Icon }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          onClick={close}
                          aria-current={pathname === href ? "page" : undefined}
                          className="flex min-h-12 items-center gap-3 rounded-[14px] px-3.5 font-medium text-forest transition-colors hover:bg-mint aria-[current]:bg-mint"
                        >
                          <Icon size={20} aria-hidden className="text-action" />
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/services"
                    onClick={close}
                    aria-current={pathname === "/services" ? "page" : undefined}
                    className="mt-2 flex min-h-12 items-center justify-between rounded-[14px] bg-mint px-3.5 font-semibold text-action transition-colors hover:bg-sage"
                  >
                    All services
                    <ArrowRight size={18} aria-hidden />
                  </Link>
                </div>
              </div>
            );
          })}
        </nav>

        <Link href="/contact" onClick={close} className={buttonClass({ size: "sm", className: "max-md:hidden" })}>
          Talk to Us
        </Link>

        <button
          ref={menuButton}
          type="button"
          aria-expanded={open === "menu"}
          aria-controls="mobile-menu"
          aria-label={open === "menu" ? "Close menu" : "Open menu"}
          onClick={() => setOpen(open === "menu" ? "none" : "menu")}
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-forest md:hidden"
        >
          {open === "menu" ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={open !== "menu"}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-7.5rem)] overflow-y-auto overscroll-contain bg-white px-5 pt-2 pb-6 shadow-[0_24px_40px_rgb(23_61_43/0.16)] md:hidden"
      >
        <ul>
          {mainLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={close}
                aria-current={pathname === link.href ? "page" : undefined}
                className="flex min-h-12 items-center text-lg font-semibold text-forest aria-[current]:text-action"
              >
                {link.label}
              </Link>
              {link.href === "/services" && (
                <ul className="pl-1">
                  {serviceLinks.map(({ href, label, icon: Icon }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={close}
                        aria-current={pathname === href ? "page" : undefined}
                        className="flex min-h-11.5 items-center gap-3 aria-[current]:font-semibold"
                      >
                        <Icon size={20} aria-hidden className="text-action" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
