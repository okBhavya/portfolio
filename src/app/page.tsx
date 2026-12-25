import { PortfolioApp } from "@/components/PortfolioApp";
import { profileConfig, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/data/profile";
import { projects } from "@/data/projects";

export default function HomePage() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const profilePageId = `${SITE_URL}/#profilepage`;

  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        dateCreated: "2026-01-01T00:00:00Z",
        dateModified: "2026-12-25T00:00:00Z",
        mainEntity: { "@id": personId },
        isPartOf: { "@id": websiteId },
        inLanguage: "en-US",
      },
      {
        "@type": "Person",
        "@id": personId,
        name: profileConfig.name,
        alternateName: profileConfig.firstName,
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        email: `mailto:${profileConfig.email}`,
        jobTitle: profileConfig.roleTitle,
        description: profileConfig.positioningStatement,
        homeLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Pilani",
            addressRegion: "Rajasthan",
            addressCountry: "IN",
          },
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: profileConfig.education.institution,
          sameAs: "https://www.bits-pilani.ac.in/",
        },
        knowsAbout: [
          "Product Management",
          "Go-To-Market Strategy",
          "Customer Discovery",
          "Growth & Retention Analytics",
          "RFM Segmentation",
          "A/B Testing",
          "SQL & DuckDB",
          "Python",
          "LLM & RAG Workflows",
        ],
        sameAs: profileConfig.socials
          .filter((s) => s.id !== "email")
          .map((s) => s.href),
        mainEntityOfPage: { "@id": profilePageId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: SITE_TITLE,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        publisher: { "@id": personId },
        inLanguage: "en-US",
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#work`,
        name: "Selected Product & GTM Case Studies",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          url: `${SITE_URL}/projects/${project.slug}`,
        })),
      },
    ],
  };

  const jsonLdString = JSON.stringify(homeJsonLd).replace(/</g, "\\u003c");

  return (
    <>
      <PortfolioApp />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString }}
      />
    </>
  );
}
