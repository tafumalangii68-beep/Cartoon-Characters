import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social sharing image, generated at build time. Text only — no character artwork. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#f7f5f2",
          color: "#1f1d1b",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 96,
            height: 96,
            borderRadius: 20,
            background: "#2f6b64",
            color: "#ffffff",
            fontSize: 44,
            fontWeight: 700,
          }}
        >
          CC
        </div>
        <div style={{ marginTop: 40, fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>{siteConfig.name}</div>
        <div style={{ marginTop: 16, fontSize: 36, color: "#5f5a54" }}>{siteConfig.tagline}</div>
      </div>
    ),
    size,
  );
}
