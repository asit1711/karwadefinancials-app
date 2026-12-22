import type { Metadata } from "next";
import { facts } from "@/data/facts";
import { mainLinks, serviceLinks } from "@/data/navigation";

export const siteName = facts.brand.text;

export const sitePaths = [
  ...mainLinks.map((link) => link.href),
  ...serviceLinks.map((link) => link.href),
  "/privacy-policy",
  "/disclaimer",
];

type PageInfo = { title: string; description: string; path: string };

/** Title, description, canonical address and sharing details for one page. */
export function pageMetadata({ title, description, path }: PageInfo): Metadata {
  return {
    // The homepage does not pick up the name that the layout adds to other titles.
    title: path === "/" ? { absolute: `${title} | ${siteName}, Nagpur` } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName,
      locale: "en_IN",
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Plan Today. Protect Tomorrow. Grow with Confidence." }],
    },
    twitter: { card: "summary_large_image" },
  };
}
