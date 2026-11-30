export const dynamic = "force-static";
import { ImageResponse } from "next/og";

export const alt = "Sihyun Park — Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** 기본 Open Graph 이미지. 흑백 텍스트만 사용합니다. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#ffffff",
          color: "#111111",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#737373" }}>Portfolio</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 64, fontWeight: 600, letterSpacing: -1 }}>Sihyun Park</div>
          <div style={{ fontSize: 30, color: "#737373" }}>AI agents · Model optimization · Systems programming</div>
        </div>
        <div style={{ borderTop: "1px solid #e5e5e5", paddingTop: 24, fontSize: 24, color: "#737373" }}>
          Sogang University · Computer Science & Engineering
        </div>
      </div>
    ),
    size
  );
}
