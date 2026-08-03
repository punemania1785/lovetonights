import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — Bangalore Call Girls & Escort Service`;
export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          padding: "64px",
          background: "linear-gradient(135deg, #0a0a0f 0%, #16161f 50%, #1a1220 100%)",
          color: "#f0ece4",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#d4a853", letterSpacing: 4, textTransform: "uppercase" }}>
          Bangalore Escort Service
        </div>
        <div style={{ fontSize: 72, fontWeight: 700, marginTop: 16, lineHeight: 1.1, color: "#fff" }}>
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 32, marginTop: 24, color: "rgba(240,236,228,0.7)", maxWidth: 900 }}>
          Verified Bangalore Call Girls from ₹3,000/hr · Discreet · 24/7
        </div>
        <div style={{ fontSize: 28, marginTop: 40, color: "#d4a853", fontWeight: 700 }}>
          {siteConfig.phone}
        </div>
      </div>
    ),
    { ...size }
  );
}
