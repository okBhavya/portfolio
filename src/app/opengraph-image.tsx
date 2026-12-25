import { ImageResponse } from "next/og";
import { profileConfig, SITE_URL } from "@/data/profile";

export const dynamic = "force-static";
export const alt = "Bhavya Gupta Product and GTM Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const displayHost = SITE_URL.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#FAFAFA",
          color: "#09090B",
          border: "12px solid #09090B",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              backgroundColor: "#ECFDF5",
              border: "2px solid #065F46",
              borderRadius: "999px",
              padding: "10px 22px",
              fontSize: "20px",
              color: "#065F46",
              fontWeight: 700,
            }}
          >
            BITS Pilani CS &apos;27 · B.E. Computer Science
          </div>
          <div
            style={{
              fontSize: "20px",
              fontFamily: "monospace",
              color: "#52525B",
              fontWeight: 700,
            }}
          >
            PRODUCT · APM · GROWTH · GTM · FOUNDER&apos;S OFFICE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div
            style={{
              fontSize: "34px",
              color: "#065F46",
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            {profileConfig.name}
          </div>
          <div
            style={{
              fontSize: "52px",
              lineHeight: 1.08,
              fontWeight: 800,
              letterSpacing: "-0.035em",
            }}
          >
            {profileConfig.heroHeadline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #E4E4E7",
            paddingTop: "22px",
            fontSize: "22px",
            fontFamily: "monospace",
            color: "#3F3F46",
          }}
        >
          <span>+11% SU App Repeat Txns · ₹12 Cr+ Yearly Volume · ₹7L BOSM</span>
          <span style={{ fontWeight: 700, color: "#09090B" }}>
            {displayHost}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
