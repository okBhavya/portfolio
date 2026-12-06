export interface CapabilityColumn {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: Array<{
    name: string;
    detail: string;
  }>;
  provenInProjects: string[];
  provenInExperience: string[];
  accent: "emerald" | "slate";
}

export const capabilityColumns: CapabilityColumn[] = [
  {
    id: "gtm-product",
    eyebrow: "Strategy & Distribution",
    title: "GTM & Product Strategy",
    subtitle: "Finding where users drop off, sharpening the pitch, and getting teams aligned.",
    accent: "emerald",
    items: [
      {
        name: "Positioning & Value Proposition",
        detail:
          "Repositioned a stalled StudyDeck 2.0 launch around exam prep and pitched AgriGyan around farmer insurance.",
      },
      {
        name: "Customer Discovery",
        detail:
          "Scoped 17+ hospital workflows with Vitalize clients and ran 3-day field surveys with smallholder farmers.",
      },
      {
        name: "Lifecycle & Retention Strategy",
        detail:
          "Owned weekly repeat retention across ₹12 Cr+ in annual transactions for 5,000+ students on SU App.",
      },
      {
        name: "Cohort & Funnel Analysis (RFM)",
        detail:
          "Grouped 5,000+ students and 3.02M eCommerce shoppers into behavioral tiers from raw transaction logs.",
      },
      {
        name: "Experimentation (A/B Testing, CUPED)",
        detail:
          "Designed SU App payment nudge experiments and cut test sample variance by 17.1% with CUPED.",
      },
      {
        name: "Partnerships & Outreach",
        detail:
          "Managed 45 people raising ₹7 Lakhs from alumni and rolled out KITE tooling across 16,000+ schools.",
      },
    ],
    provenInProjects: ["studydeck-relaunch", "su-app-retention", "agrigyan-mvp"],
    provenInExperience: ["sutt", "legacy", "vitalize"],
  },
  {
    id: "analytics-technical",
    eyebrow: "Analytics & Shipping",
    title: "Analytics & Technical Stack",
    subtitle: "Writing the queries, building the dashboards, and shipping fixes myself.",
    accent: "slate",
    items: [
      {
        name: "SQL & DuckDB",
        detail:
          "Built out-of-time 10-day and 7-day customer pipelines processing 42.4M raw clickstream events.",
      },
      {
        name: "Python Analytics & Modeling",
        detail:
          "Trained calibrated LightGBM churn models (0.682 vs 0.519 AUC) and LambdaRank banner rankers.",
      },
      {
        name: "LLM / RAG Workflows",
        detail:
          "Shipped a LangChain RAG assistant over policy docs at KITE that cut turnaround times by 60%.",
      },
      {
        name: "BI Dashboards (Streamlit)",
        detail:
          "Built automated anomaly checks and live QA dashboards across 16,000+ public schools, cutting manual work by 70%.",
      },
      {
        name: "Clinical NLP Integrations",
        detail:
          "Wired CRF, spaCy, and BiLSTM extraction pipelines into 9 Vitalize client dashboards.",
      },
      {
        name: "Data Modeling & Testing",
        detail:
          "Wrote SQL-vs-pandas checks and shuffled-label audits so bad data doesn't skew experiment reads.",
      },
    ],
    provenInProjects: ["customer-intelligence", "su-app-retention"],
    provenInExperience: ["kite", "vitalize", "sutt"],
  },
];
