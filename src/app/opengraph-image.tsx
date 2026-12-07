import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/portfolio";

export const alt = `${siteConfig.fullName} — ${siteConfig.roleTitle}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          backgroundColor: "#08090D",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(66, 99, 255, 0.28), transparent 45%), radial-gradient(circle at 18% 85%, rgba(124, 58, 237, 0.22), transparent 48%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontSize: 32,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              display: "flex",
            }}
          >
            <span>SADiQUE</span>
            <span style={{ color: "#4263FF" }}>.</span>
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#A1A1AA",
              border: "1px solid rgba(255,255,255,0.14)",
              borderRadius: 999,
              padding: "10px 22px",
            }}
          >
            {siteConfig.domain}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 18,
              letterSpacing: "0.24em",
              color: "#4263FF",
              fontWeight: 700,
            }}
          >
            HELLO, I&apos;M
          </div>
          <div
            style={{
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            MUHAMMED SADIQUE
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#A1A1AA",
              fontWeight: 500,
            }}
          >
            {siteConfig.roleTitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 26,
            fontSize: 20,
            color: "#A1A1AA",
          }}
        >
          <span>Design · Marketing · Web Development</span>
          <span style={{ color: "#FFFFFF" }}>Creative Digital Professional</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
