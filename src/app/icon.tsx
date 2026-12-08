import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #05070a 0%, #0b1017 100%)",
          borderRadius: 16,
          border: "2px solid rgba(0, 123, 255, 0.5)",
          color: "#FFFFFF",
          fontSize: 34,
          fontWeight: 800,
          letterSpacing: "-0.04em",
        }}
      >
        <span>S</span>
        <span style={{ color: "#007bff" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
