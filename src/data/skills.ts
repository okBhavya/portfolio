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
    eyebrow: "Strategy & Execution",
    title: "GTM & Product Strategy",
    subtitle: "Turning buyer friction and cohort behavior into distribution, retention, and revenue.",
    accent: "emerald",
    items: [
      {
        name: "Positioning & Value Proposition",
        detail:
          "Reframed stalled StudyDeck 2.0 launch around exam prep and positioned AgriGyan around farmer yield insurance.",
      },
      {
        name: "Customer Discovery",
        detail:
          "Scoped 17+ hospital workflows with Vitalize clients and conducted 3-day on-ground surveys with smallholder farmers.",
      },
      {
        name: "Lifecycle & Retention Strategy",
        detail:
          "Owned weekly repeat retention across ₹12 Cr+ annual transactions and 5,000+ students on SU App.",
      },
      {
        name: "Cohort & Funnel Analysis (RFM)",
        detail:
          "Segmented 5,000+ students and 3.02M eCommerce users into actionable behavioral tiers.",
      },
      {
        name: "Experimentation (A/B Testing, CUPED)",
        detail:
          "Shipped SU App nudge experiments and cut test variance by 17.1% via pre-period CUPED sizing.",
      },
      {
        name: "Partnerships & Outreach",
        detail:
          "Led 45 members raising ₹7 Lakhs from alumni and scaled KITE rollouts across 16,000+ public schools.",
      },
    ],
    provenInProjects: ["studydeck-relaunch", "su-app-retention", "agrigyan-mvp"],
    provenInExperience: ["sutt", "legacy", "vitalize"],
  },
  {
    id: "analytics-technical",
    eyebrow: "Technical Leverage",
    title: "Analytics & Technical Stack",
    subtitle: "Shipping pipelines, dashboards, and AI workflows directly without waiting in engineering queues.",
    accent: "slate",
    items: [
      {
        name: "SQL & DuckDB",
        detail:
          "Built out-of-time 10-day/7-day behavioral pipelines processing 42.4M eCommerce clickstream events.",
      },
      {
        name: "Python Analytics & Modeling",
        detail:
          "Trained calibrated LightGBM churn/propensity models (0.682 vs 0.519 AUC) and LambdaRank rankers.",
      },
      {
        name: "LLM / RAG Workflows",
        detail:
          "Shipped a LangChain RAG policy assistant that cut KITE query turnaround by 60%.",
      },
      {
        name: "BI Dashboards (Streamlit)",
        detail:
          "Built live data-quality and anomaly dashboards cutting manual QA review across 16,000+ schools by 70%.",
      },
      {
        name: "Clinical NLP Integrations",
        detail:
          "Integrated CRF, spaCy, and BiLSTM extraction pipelines into 9 Vitalize client dashboards.",
      },
      {
        name: "Data Modeling & Testing",
        detail:
          "Enforced SQL-vs-pandas parity checks, leakage audits, and automated anomaly alerts.",
      },
    ],
    provenInProjects: ["customer-intelligence", "su-app-retention"],
    provenInExperience: ["kite", "vitalize", "sutt"],
  },
];
