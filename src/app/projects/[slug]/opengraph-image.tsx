import { ImageResponse } from "next/og";
import { profileConfig, SITE_URL } from "@/data/profile";
import { projects } from "@/data/projects";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug || p.id === slug);
  const headlineMetric = project?.metrics[0];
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
              backgroundColor: "#ECFDF5",
              border: "2px solid #065F46",
              borderRadius: "999px",
              padding: "8px 20px",
              fontSize: "20px",
              color: "#065F46",
              fontWeight: 700,
            }}
          >
            {project ? project.tags.slice(0, 3).join(" · ") : "GTM Case Study"}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "20px",
              fontFamily: "monospace",
              color: "#52525B",
              fontWeight: 700,
            }}
          >
            {`${profileConfig.name} · BITS Pilani '27`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "46px",
              lineHeight: 1.12,
              fontWeight: 800,
              letterSpacing: "-0.03em",
            }}
          >
            {project?.title ?? "GTM Case Study"}
          </div>

          {headlineMetric && (
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "16px",
                backgroundColor: "#FFFFFF",
                border: "2px solid #D4D4D8",
                borderRadius: "16px",
                padding: "18px 26px",
              }}
            >
              <span
                style={{
                  fontSize: "34px",
                  fontFamily: "monospace",
                  fontWeight: 800,
                  color: "#065F46",
                }}
              >
                {headlineMetric.value}
              </span>
              <span
                style={{
                  fontSize: "22px",
                  fontWeight: 600,
                  color: "#3F3F46",
                }}
              >
                {headlineMetric.label}
              </span>
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #E4E4E7",
            paddingTop: "22px",
            fontSize: "22px",
            color: "#52525B",
          }}
        >
          <span>{`${displayHost}/projects/${project?.slug ?? ""}`}</span>
          <span style={{ fontWeight: 700, color: "#065F46" }}>
            GTM Case Study Brief
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
