import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const leaves = ["#8AC294", "#6BAD7C", "#A3D0A9", "#2F7450"];

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#EAF5E9", padding: 14 }}>
      <svg width="152" height="152" viewBox="0 0 200 200">
        {leaves.map((colour, index) => (
          <path
            key={colour}
            transform={`rotate(${index * 90} 100 100)`}
            d="M100 100C100 55 60 14 14 14C14 60 55 100 100 100Z"
            fill={colour}
          />
        ))}
      </svg>
    </div>,
    size,
  );
}
