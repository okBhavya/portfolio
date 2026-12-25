export interface ExperienceMetric {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  decimals?: number;
}

export interface ExperienceItem {
  id: string;
  section: "internships" | "leadership";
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
    share: "Daily campus buyers",
    pattern:
      "Repeat small food and outlet purchases across multiple campus vendors every day.",
    productAction:
      "Keep checkout fast and stay out of their way during lunch and night-canteen rush.",
    experimentHypothesis:
      "Test light vendor-affinity shortcuts to nudge an extra weekly order.",
  },
  {
    id: "selective",
    cohort: "Vendor-Loyal Spenders",
    share: "1–2 spot habits",
    pattern:
      "Most spend goes to one or two regular spots on campus on a predictable schedule.",
    productAction:
      "Show relevant nearby campus outlets and fest stalls without cluttering checkout.",
    experimentHypothesis:
      "Measure second-vendor trial rates when we rank nearby options by past affinity.",
  },
  {
    id: "episodic",
    cohort: "Event & Fest Burst Users",
    share: "Spiky fest usage",
    pattern:
      "Heavy wallet top-ups during BOSM followed by quiet weeks once the fest ends.",
    productAction:
      "Convert fest signups into regular weekday campus users right after the event.",
    experimentHypothesis:
      "Test post-fest reminder prompts scored with a gradient-boosted repeat likelihood model.",
  },
  {
    id: "churn-risk",
    cohort: "Low-Balance Drop-Off Segment",
    share: "At-risk wallets",
    pattern:
      "Balances fall near zero after a string of small purchases, and users quietly stop opening the app.",
    productAction:
      "Send a well-timed top-up reminder right before their next usual buy without pinging daily users.",
    experimentHypothesis:
      "Run A/B tests on payment nudges triggered by logistic regression and GBDT churn risk scores.",
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "vitalize",
    section: "internships",
    organization: "Vitalize Healthcare",
    shortOrg: "Vitalize Healthcare",
    role: "Forward Deployed Engineer (FDE) Intern",
    period: "May 2026 – Jul 2026",
    location: "Healthcare SaaS",
    impactTag: "Client Scoping & Product Rollout",
    accent: "emerald",
    summary:
      "Worked alongside hospital teams to track down slow manual workflows and wire clinical extraction pipelines into client dashboards.",
    achievements: [
      "Scoped product requirements directly with client teams and cut bottlenecks across 17+ hospital workflows.",
      "Deployed ML extraction pipelines across 9 client dashboards so clinical data flowed automatically between modules.",
      "Benchmarked 3 NLP models (CRF, spaCy, BiLSTM) on clinical records to balance accuracy against response time.",
    ],
    metrics: [
      { value: 17, suffix: "+", label: "Workflows scoped" },
      { value: 9, label: "Client dashboards" },
      { value: 3, label: "NLP models tested" },
    ],
    tags: [
      "Product Discovery",
      "FDE",
      "Clinical Workflows",
      "CRF · spaCy · BiLSTM",
    ],
  },
  {
    id: "lemici",
    section: "internships",
    organization: "LeMiCi IQ",
    shortOrg: "LeMiCi IQ",
    role: "Product Management Intern",
    period: "Nov 2025 – Dec 2025",
    location: "Investor Matching",
    impactTag: "PRDs & Experimentation",
    accent: "amber",
    summary:
      "Owned investor-matching PRDs, analyzed funding rounds to shape LLM-powered matching requirements, and validated rankings with time-aware backtesting.",
    achievements: [
      "Owned investor-matching PRDs; A/B tested 83 users, lifting task completion ~25% via discovery flows.",
      "Analyzed 1,518 funding rounds, mapping ~3,170 investors to guide LLM-powered matching requirements.",
      "Benchmarked 3 competitors; built time-aware backtesting with sourced deal data to validate rankings.",
    ],
    metrics: [
      { value: 25, prefix: "~", suffix: "%", label: "Task completion lift" },
      { value: 83, label: "Users A/B tested" },
      { value: 1518, label: "Funding rounds analyzed" },
    ],
    tags: [
      "PRDs",
      "A/B Testing",
      "Discovery Flows",
      "LLM Matching",
    ],
  },
  {
    id: "kite",
    section: "internships",
    organization: "KITE (Kerala Infrastructure and Technology for Education)",
    shortOrg: "KITE · Samagra",
    role: "AI/ML Intern",
    period: "May 2025 – Jul 2025",
    location: "Kerala, India",
    impactTag: "Stakeholder Rollout",
    accent: "slate",
    summary:
      "Worked with KITE policy and QA leads to roll out Samagra tools across Kerala's public school system.",
    achievements: [
      "Partnered with policy and QA stakeholders to roll out Samagra tools across 16,000+ public schools.",
      "Cut policy query turnaround by 60% by shipping a LangChain RAG assistant over policy docs.",
      "Reduced manual QA workload by 70% using automated anomaly checks and Streamlit dashboards.",
    ],
    metrics: [
      { value: 16000, suffix: "+", label: "Public schools" },
      { value: 70, suffix: "%", label: "Less manual QA" },
      { value: 60, suffix: "%", label: "Faster policy lookup" },
    ],
    tags: [
      "Stakeholder Rollout",
      "LangChain RAG",
      "Streamlit",
      "Anomaly Checks",
    ],
  },
  {
    id: "sutt",
    section: "leadership",
    organization: "Students' Union Technical Team (SUTT), BITS Pilani",
    shortOrg: "SUTT · SU App",
    role: "Product Lead, SU App",
    period: "Sept 2025 – Sept 2026",
    location: "Pilani, India",
    impactTag: "Product & Retention Leadership",
    accent: "emerald",
    summary:
      "Owned retention strategy, behavioral segmentation, and lifecycle experiments for the campus super-app handling everyday student payments, food orders, and fest transactions.",
    achievements: [
      "Owned retention strategy for the campus app driving INR 12 Cr+ in annual transactions across 5,000+ students.",
      "Segmented 5,000+ users via RFM cohorts, diagnosing 18% checkout drop-offs from low-balance friction.",
      "Launched churn-triggered quick-pay nudges via A/B tests, lifting weekly repeat transactions by 11%.",
    ],
    metrics: [
      { value: 12, prefix: "₹", suffix: " Cr+", label: "Annual spend" },
      { value: 18, suffix: "%", label: "Checkout drop diagnosed" },
      { value: 11, prefix: "+", suffix: "%", label: "Repeat txn lift" },
    ],
    tags: [
      "Product Leadership",
      "Retention",
      "RFM Cohorts",
      "Churn & A/B Testing",
    ],
    hasProductExplorer: true,
  },
  {
    id: "legacy",
    section: "leadership",
    organization: "Department of Legacy, BITS Pilani",
    shortOrg: "Dept. of Legacy",
    role: "President",
    period: "Aug 2025 – Apr 2026",
    location: "Pilani, India",
    impactTag: "Partnerships & Org Leadership",
    accent: "amber",
    summary:
      "Led alumni sponsorship outreach and ran a 45-person student organization raising funds for BOSM (BITS Pilani's annual sports fest).",
    achievements: [
      "Raised INR 7 Lakhs in alumni sponsorships for BOSM through targeted donor outreach and pitches.",
      "Managed a 45-member team across alumni prospecting, sponsorship pitching, and campaign tracking.",
      "Set up structured donor stewardship channels with the BITS Alumni Association for BOSM.",
    ],
    metrics: [
      { value: 7, prefix: "₹", suffix: " Lakhs", label: "Raised for BOSM" },
      { value: 45, label: "Team managed" },
    ],
    tags: [
      "Org Leadership",
      "Sponsorships",
      "Team of 45",
      "BITSAA Partnerships",
    ],
  },
];
