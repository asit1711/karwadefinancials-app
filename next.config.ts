import type { NextConfig } from "next";
import { openItems } from "./src/data/facts.ts";

// The public site must not go live while details are still waiting for the client.
if (process.env.NEXT_PUBLIC_SITE_STATUS === "live") {
  const open = openItems();
  if (open.length > 0) {
    throw new Error(
      `NEXT_PUBLIC_SITE_STATUS is "live", but ${open.length} details in src/data/facts.ts still need confirming.\n` +
        "Run `npm run check:launch` to list them.",
    );
  }
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  // Pages on the client's current WordPress site that have a new home here.
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/team", destination: "/about", permanent: true },
      { source: "/projects", destination: "/services", permanent: true },
      { source: "/hello-world", destination: "/resources", permanent: true },
      { source: "/the-biggest-financial-claim-in-history", destination: "/resources", permanent: true },
    ];
  },
};

export default nextConfig;
