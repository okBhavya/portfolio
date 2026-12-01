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
          backgroundColor: "#F7F3EB",
          color: "#1F2421",
          border: "14px solid #1F2421",
          fontFamily: "Georgia, serif",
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
              backgroundColor: "#EFE8DA",
              border: "2.5px solid #1F2421",
              borderRadius: "999px",
              padding: "10px 22px",
              fontSize: "20px",
              fontFamily: "sans-serif",
              fontWeight: 700,
            }}
          >
            {project
              ? project.categories.join(" · ")
              : "Engineering Case Study"}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "20px",
              fontFamily: "monospace",
              color: "#B54B0D",
              fontWeight: 700,
            }}
          >
            {`${profileConfig.name} · BITS Pilani '27`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "48px",
              lineHeight: 1.12,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            {project?.title ?? "Project Case Study"}
          </div>

          {headlineMetric && (
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "16px",
                backgroundColor: "#FFFDF9",
                border: "3px solid #1F2421",
                borderRadius: "20px",
                padding: "18px 26px",
              }}
            >
              <span
                style={{
                  fontSize: "40px",
                  fontFamily: "monospace",
                  fontWeight: 800,
                  color: "#B54B0D",
                }}
              >
                {headlineMetric.value}
              </span>
              <span
                style={{
                  fontSize: "24px",
                  fontFamily: "sans-serif",
                  fontWeight: 700,
                  color: "#1B5745",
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
            borderTop: "2.5px solid #D7CEBE",
            paddingTop: "20px",
            fontSize: "20px",
            fontFamily: "sans-serif",
            fontWeight: 600,
            color: "#3A413C",
          }}
        >
          <span>{`${displayHost}/projects/${project?.slug ?? ""}`}</span>
          <span style={{ color: "#1B5745", fontWeight: 700 }}>
            Case Study &amp; Evaluation Notes
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
