export interface SkillItem {
  name: string;
  href: string;
  proofLabel: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "product",
    title: "Product",
    items: [
      { name: "PRDs & Scoping", href: "#experience", proofLabel: "LeMiCi IQ" },
      { name: "User Interviews", href: "/projects/studydeck-relaunch", proofLabel: "StudyDeck 2.0" },
      { name: "Field Discovery", href: "/projects/agrigyan-mvp", proofLabel: "AgriGyan" },
      { name: "Workflow Audits", href: "#experience", proofLabel: "Vitalize" },
      { name: "MVP Definition", href: "/projects/agrigyan-mvp", proofLabel: "AgriGyan" },
    ],
  },
  {
    id: "growth-gtm",
    title: "Growth and GTM",
    items: [
      { name: "Retention Strategy", href: "/projects/su-app-retention", proofLabel: "SU App" },
      { name: "Positioning & Relaunch", href: "/projects/studydeck-relaunch", proofLabel: "StudyDeck 2.0" },
      { name: "A/B Testing", href: "/projects/su-app-retention", proofLabel: "SU App" },
      { name: "Competitive Benchmarking", href: "#experience", proofLabel: "LeMiCi IQ" },
      { name: "Partnerships & Outreach", href: "#experience", proofLabel: "Dept. of Legacy" },
    ],
  },
  {
    id: "data",
    title: "Data",
    items: [
      { name: "SQL & DuckDB", href: "/projects/customer-intelligence", proofLabel: "REES46" },
      { name: "RFM Cohort Analysis", href: "/projects/su-app-retention", proofLabel: "SU App" },
      { name: "Python & LightGBM", href: "/projects/customer-intelligence", proofLabel: "REES46" },
      { name: "CUPED Power Sizing", href: "/projects/customer-intelligence", proofLabel: "REES46" },
      { name: "LangChain RAG & Streamlit", href: "#experience", proofLabel: "KITE" },
    ],
  },
];
