import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { Fact } from "@/components/common/Fact";
import { LogoMark } from "@/components/common/LogoMark";
import { ContactDock } from "@/components/layout/ContactDock";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { openItems } from "@/data/facts";
import { siteName } from "@/lib/metadata";
import { isLive, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

// Rebuild pages once a day, so the year in the footer stays right.
export const revalidate = 86400;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${siteName}, Nagpur`, template: `%s | ${siteName}, Nagpur` },
  // Search engines stay out until the client has confirmed everything.
  robots: isLive ? undefined : { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#eaf5e9" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning data-scroll-behavior="smooth" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-30 rounded-full bg-forest px-6 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        {!isLive && (
          <aside aria-label="Preview" className="bg-gold-soft px-5 py-2.5 text-center text-sm leading-[1.45]">
            {openItems().length > 0
              ? "Preview. Gold marks details for the client to confirm."
              : "Preview. This website is not public yet."}
          </aside>
        )}
        <Header
          brand={
            <>
              <LogoMark height={34} />
              <Fact id="brand" />
            </>
          }
        />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <ContactDock />
      </body>
    </html>
  );
}
