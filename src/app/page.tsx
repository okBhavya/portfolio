import { PortfolioApp } from "@/components/PortfolioApp";
import { profileConfig, SITE_URL } from "@/data/profile";

export default function HomePage() {
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: profileConfig.name,
        url: SITE_URL,
        email: `mailto:${profileConfig.email}`,
        telephone: profileConfig.phone,
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: profileConfig.education.institution,
        },
        sameAs: profileConfig.socials
          .filter((s) => s.id !== "email")
          .map((s) => s.href),
        jobTitle: profileConfig.roleTitle,
        description: profileConfig.positioningStatement,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: `${profileConfig.name} — GTM, Growth & Technical Product Portfolio`,
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en-US",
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
