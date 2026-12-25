import { VERIFIED_METRICS } from "./siteContent";

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location?: string;
  bullets: [string, string];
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
    share: "Daily buyers",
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
      "Measure second-vendor trial rates when nearby options are ranked by past affinity.",
  },
  {
    id: "episodic",
    cohort: "Event & Fest Burst Users",
    share: "Spiky fest usage",
    pattern:
      "Heavy wallet top-ups during BOSM followed by quiet weeks once the fest ends.",
    productAction:
      "Follow up right after the fest to convert event signups into weekday buyers.",
    experimentHypothesis:
      "Test post-fest reminder prompts scored with a gradient-boosted repeat likelihood model.",
  },
  {
    id: "churn-risk",
    cohort: "Low-Balance Drop-Off Segment",
    share: "At-risk wallets",
    pattern:
      "Balances fall near zero after a string of small purchases, and users stop opening the app.",
    productAction:
      "Send a top-up nudge before their next usual purchase without pinging daily regulars.",
    experimentHypothesis:
      "Run A/B tests on payment nudges triggered by logistic regression and GBDT churn risk scores.",
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "sutt",
    organization: "Students' Union Technical Team (SUTT), BITS Pilani",
    role: "Product Lead, SU App",
    period: "Sept 2025 – Sept 2026",
    location: "Pilani, India",
    bullets: [
      `Traced ${VERIFIED_METRICS.suApp.checkoutDropOff} checkout drop-off to low wallet balances via funnel and RFM cohort analysis across ${VERIFIED_METRICS.suApp.students} students.`,
      "Owned retention strategy and shipped churn-triggered quick-pay nudges tested in live A/B experiments.",
    ],
  },
  {
    id: "vitalize",
    organization: "Vitalize Healthcare",
    role: "Forward Deployed Engineer (FDE) Intern",
    period: "May 2026 – Jul 2026",
    bullets: [
      `Scoped clinical requirements with client teams across ${VERIFIED_METRICS.vitalize.workflowsScoped} hospital workflows and deployed ML extraction pipelines across ${VERIFIED_METRICS.vitalize.clientDashboards} client dashboards.`,
      `Benchmarked ${VERIFIED_METRICS.vitalize.nlpModelsBenchmarked} NLP models (CRF, spaCy, BiLSTM) on clinical records to balance accuracy and latency.`,
    ],
  },
  {
    id: "lemici",
    organization: "LeMiCi IQ",
    role: "Product Management Intern",
    period: "Nov 2025 – Dec 2025",
    bullets: [
      `Lifted task completion by ${VERIFIED_METRICS.lemici.taskCompletionLift} in an A/B test with ${VERIFIED_METRICS.lemici.usersTested} users after owning investor-matching PRDs and discovery flows.`,
      `Analyzed ${VERIFIED_METRICS.lemici.fundingRoundsAnalyzed} funding rounds (${VERIFIED_METRICS.lemici.investorsMapped} investors), benchmarked ${VERIFIED_METRICS.lemici.competitorsBenchmarked} competitors, and built time-aware backtesting to validate rankings.`,
    ],
  },
  {
    id: "kite",
    organization: "KITE (Kerala Infrastructure and Technology for Education)",
    role: "AI/ML Intern",
    period: "May 2025 – Jul 2025",
    location: "Kerala, India",
    bullets: [
      `Cut policy query turnaround by ${VERIFIED_METRICS.kite.policyTurnaroundReduction} with a LangChain RAG assistant and reduced QA workload by ${VERIFIED_METRICS.kite.qaWorkloadReduction} using anomaly checks and Streamlit dashboards.`,
      `Worked with KITE teams on tools rolled out to ${VERIFIED_METRICS.kite.publicSchools} public schools.`,
    ],
  },
  {
    id: "legacy",
    organization: "Department of Legacy, BITS Pilani",
    role: "President",
    period: "Aug 2025 – Apr 2026",
    location: "Pilani, India",
    bullets: [
      `Raised ${VERIFIED_METRICS.legacy.sponsorshipsRaised} in alumni sponsorships for BOSM through targeted donor outreach.`,
      `Led a ${VERIFIED_METRICS.legacy.teamSize}-member team across prospecting, pitching, and stewardship with the BITS Alumni Association.`,
    ],
  },
];
