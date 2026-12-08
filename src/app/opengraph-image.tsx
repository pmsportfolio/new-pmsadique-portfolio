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
          backgroundColor: "#05070a",
          backgroundImage:
            "radial-gradient(circle at 50% 35%, rgba(26, 32, 48, 0.9), transparent 70%), radial-gradient(circle at 80% 20%, rgba(0, 123, 255, 0.25), transparent 45%)",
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
            <span style={{ color: "#007bff" }}>.</span>
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#949ba5",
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
              color: "#38bdf8",
              fontWeight: 700,
            }}
          >
            WELCOME · PORTFOLIO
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
              fontSize: 26,
              color: "#949ba5",
              fontWeight: 500,
            }}
          >
            Digital Marketer &amp; SEO Expert · Malappuram, Kerala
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
            color: "#949ba5",
          }}
        >
          <span>Design · Branding · Motion · Web · SEO</span>
          <span style={{ color: "#FFFFFF" }}>Creative Digital Professional</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
