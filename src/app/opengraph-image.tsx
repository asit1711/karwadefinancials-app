import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/common/LogoMark";
import { facts } from "@/data/facts";

export const alt = "Plan Today. Protect Tomorrow. Grow with Confidence.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const leaves = ["#6BAD7C", "#8AC294", "#A3D0A9", "#8AC294", "#A3D0A9", "#6BAD7C"];

/** The picture shown when a page is shared on WhatsApp or social media. */
export default async function Image() {
  const manrope = await readFile(join(process.cwd(), "src/assets/manrope-700.woff"));

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#EAF5E9",
        color: "#173D2B",
        fontFamily: "Manrope",
      }}
    >
      <div style={{ position: "absolute", right: 0, bottom: 0, width: 420, height: 630, display: "flex", flexWrap: "wrap-reverse", justifyContent: "flex-end", alignContent: "flex-start" }}>
        {leaves.map((colour, index) => (
          <svg key={index} width="210" height="210" viewBox="0 0 100 100">
            <path
              d={
                index % 4 === 0 || index % 4 === 3
                  ? "M0 100C0 45 45 0 100 0C100 55 55 100 0 100Z"
                  : "M100 100C100 45 55 0 0 0C0 55 45 100 100 100Z"
              }
              fill={colour}
            />
          </svg>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 38, letterSpacing: "-0.03em" }}>
        <LogoMark height={56} />
        {facts.brand.text}
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.14, letterSpacing: "-0.04em" }}>
        <span>Plan Today.</span>
        <span>Protect Tomorrow.</span>
        <span>Grow with</span>
        <span>Confidence.</span>
      </div>
      <div style={{ fontSize: 30 }}>Insurance, mutual funds and loans in Nagpur</div>
    </div>,
    { ...size, fonts: [{ name: "Manrope", data: manrope, weight: 700 }] },
  );
}
