import type { MetadataRoute } from "next";
import { sitePaths } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePaths.map((path) => ({ url: `${siteUrl}${path === "/" ? "" : path}` }));
}
