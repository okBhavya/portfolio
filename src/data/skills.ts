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
    id: "product-gtm",
    eyebrow: "Product & GTM Strategy",
    title: "Product, Positioning & Growth",
    subtitle: "Scoping what users actually need, fixing onboarding friction, and driving retention.",
    accent: "emerald",
    items: [
      {
        name: "Product & Customer Discovery",
        detail:
          "Scoped 17+ hospital workflows with Vitalize clients, audited stalled StudyDeck 2.0 adoption, and ran 3-day farmer field surveys.",
      },
      {
        name: "Positioning & Product Relaunches",
        detail:
          "Repositioned StudyDeck 2.0 into an exam-prep hub and shaped AgriGyan's pitch around crop insurance access.",
      },
      {
        name: "Retention & Lifecycle Strategy",
        detail:
          "Owned product retention across ₹12 Cr+ in annual transactions and 5,000+ students on SU App.",
      },
      {
        name: "Cohort & Funnel Analysis (RFM)",
        detail:
          "Grouped 5,000+ students and 3.02M eCommerce shoppers into behavioral cohorts directly from raw logs.",
      },
      {
        name: "Experimentation (A/B Testing, CUPED)",
        detail:
          "Designed SU App payment nudge experiments and cut test variance by 17.1% with CUPED power sizing.",
      },
      {
        name: "Partnerships & Stakeholder Rollouts",
        detail:
          "Led 45 people raising ₹7 Lakhs from alumni and shipped KITE tools with state policy leads across 16,000+ schools.",
      },
    ],
    provenInProjects: ["studydeck-relaunch", "su-app-retention", "agrigyan-mvp"],
    provenInExperience: ["sutt", "legacy", "vitalize"],
  },
  {
    id: "analytics-technical",
    eyebrow: "Analytics & Shipping",
    title: "Data, AI & Technical Stack",
    subtitle: "Writing the queries, training the models, and shipping workflows myself.",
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
