export interface ExperienceMetric {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  decimals?: number;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  shortOrg: string;
  role: string;
  period: string;
  location: string;
  impactTag: string;
  accent: "emerald" | "slate" | "amber";
  summary: string;
  achievements: string[];
  metrics: ExperienceMetric[];
  tags: string[];
  hasProductExplorer?: boolean;
}

export interface SuttCohortRow {
  id: string;
  cohort: string;
  share: string;
  pattern: string;
  productAction: string;
  experimentHypothesis: string;
}

export const suttProductPlaybook: SuttCohortRow[] = [
  {
    id: "power",
    cohort: "High-Frequency Regulars",
    share: "Core daily transactors",
    pattern:
      "Frequent low-ticket food & outlet payments across multiple campus vendors.",
    productAction:
      "Protect checkout speed and reinforce habitual vendor loops during peak dining hours.",
    experimentHypothesis:
      "A/B test tailored vendor-affinity quick-pay nudges to lift weekly repeat frequency.",
  },
  {
    id: "selective",
    cohort: "Vendor-Loyal Spenders",
    share: "Single-vendor affinity",
    pattern:
      "Concentrated wallet spend at 1–2 preferred campus outlets with predictable schedules.",
    productAction:
      "Cross-pollinate discovery toward adjacent campus merchants and fest events.",
    experimentHypothesis:
      "Measure cross-vendor trial lift via affinity-ranked surface placement.",
  },
  {
    id: "episodic",
    cohort: "Event & Fest Burst Users",
    share: "Spiky seasonal activity",
    pattern:
      "Sharp wallet top-ups during BOSM and campus fests followed by inactive weeks.",
    productAction:
      "Convert one-off event transactors into habitual post-fest campus app users.",
    experimentHypothesis:
      "Compare post-event retention prompts triggered by GBDT propensity scores.",
  },
  {
    id: "churn-risk",
    cohort: "Low-Balance Drop-Off Segment",
    share: "Elevated churn risk",
    pattern:
      "Wallet balance nears zero after consecutive small purchases, causing silent repeat-usage bottlenecks.",
    productAction:
      "Intervene before abandonment with timely top-up nudges without over-notifying active cohorts.",
    experimentHypothesis:
      "A/B test churn-model-triggered payment & top-up nudges to lift weekly repeat retention.",
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "vitalize",
    organization: "Vitalize Healthcare",
    shortOrg: "Vitalize Healthcare",
    role: "Forward Deployed Engineer (FDE) Intern",
    period: "May 2026 – Jul 2026",
    location: "Healthcare SaaS",
    impactTag: "Client Scoping & Deployment",
    accent: "emerald",
    summary:
      "Partnered directly with hospital client teams to diagnose workflow bottlenecks and deploy production clinical NLP extraction across core dashboards.",
    achievements: [
      "Scoped clinical requirements directly with client teams to eliminate bottlenecks across 17+ hospital workflows.",
      "Deployed ML extraction pipelines across 9 client dashboards, automating end-to-end clinical data flow across modules.",
      "Benchmarked 3 NLP models (CRF, spaCy, BiLSTM) on clinical records to balance client accuracy and latency requirements.",
    ],
    metrics: [
      { value: 17, suffix: "+", label: "Hospital workflows scoped" },
      { value: 9, label: "Client dashboards live" },
      { value: 3, label: "NLP models benchmarked" },
    ],
    tags: [
      "Client Discovery",
      "Forward Deployed",
      "Clinical Workflows",
      "CRF · spaCy · BiLSTM",
    ],
  },
  {
    id: "sutt",
    organization: "Students' Union Technical Team (SUTT), BITS Pilani",
    shortOrg: "SUTT · SU App",
    role: "Product Lead, SU App",
    period: "Jul 2025 – Sept 2026",
    location: "Pilani, India",
    impactTag: "Retention & Experimentation",
    accent: "emerald",
    summary:
      "Owned end-to-end retention strategy, behavioral segmentation, and lifecycle experiments for BITS Pilani's primary campus payments super-app.",
    achievements: [
      "Owned retention strategy for the campus app processing INR 12 Cr+ in annual transactions across 5,000+ students.",
      "Segmented 5,000+ users using RFM cohorts to pinpoint low-balance friction and repeat-usage drop-offs.",
      "Ran A/B experiments and targeted payment nudges powered by churn models to lift weekly repeat retention.",
    ],
    metrics: [
      { value: 12, prefix: "₹", suffix: " Cr+", label: "Annual volume" },
      { value: 5000, suffix: "+", label: "Students segmented" },
    ],
    tags: [
      "Retention Strategy",
      "RFM Cohorts",
      "Churn Modeling",
      "A/B Testing",
    ],
    hasProductExplorer: true,
  },
  {
    id: "legacy",
    organization: "Department of Legacy, BITS Pilani",
    shortOrg: "Dept. of Legacy",
    role: "President",
    period: "Aug 2025 – Apr 2026",
    location: "Pilani, India",
    impactTag: "Partnerships & Outbound",
    accent: "amber",
    summary:
      "Led outbound alumni fundraising, donor positioning, and a 45-person student organization funding BOSM (BITS Open Sports Meet).",
    achievements: [
      "Raised INR 7 Lakhs in alumni sponsorships for BOSM through targeted donor positioning and outbound outreach.",
      "Led a 45-member team across alumni prospecting, sponsorship pitching, and end-to-end campaign tracking.",
      "Built structured stewardship and donor channels with the BITS Alumni Association for BOSM (BITS Pilani's annual sports fest).",
    ],
    metrics: [
      { value: 7, prefix: "₹", suffix: " Lakhs", label: "Sponsorships raised" },
      { value: 45, label: "Outreach members led" },
    ],
    tags: [
      "Donor Positioning",
      "Outbound Pipeline",
      "Team of 45",
      "BITSAA Partnerships",
    ],
  },
  {
    id: "kite",
    organization: "KITE (Kerala Infrastructure and Technology for Education)",
    shortOrg: "KITE · Samagra",
    role: "AI/ML Intern",
    period: "May 2025 – Jul 2025",
    location: "Kerala, India",
    impactTag: "Stakeholder Rollout",
    accent: "slate",
    summary:
      "Partnered closely with statewide policy and QA stakeholders to roll out Samagra operational tooling across Kerala's public school network.",
    achievements: [
      "Partnered with policy and QA stakeholders to roll out Samagra tools across 16,000+ public schools.",
      "Reduced policy query turnaround by 60% by shipping a LangChain RAG assistant over policy documents.",
      "Cut QA workload by 70% via automated anomaly detection and interactive Streamlit dashboards.",
    ],
    metrics: [
      { value: 16000, suffix: "+", label: "Public schools reached" },
      { value: 70, suffix: "%", label: "QA workload reduced" },
      { value: 60, suffix: "%", label: "Faster policy lookup" },
    ],
    tags: [
      "Stakeholder Alignment",
      "LangChain RAG",
      "Streamlit Dashboards",
      "Anomaly Detection",
    ],
  },
];
