import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/common/LogoMark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#173D2B",
      }}
    >
      <LogoMark height={112} colours={["#FFFFFF", "#8AC294", "#B8DDBB"]} />
    </div>,
    size,
  );
}
