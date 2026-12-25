import { VERIFIED_METRICS } from "./siteContent";

export interface CaseStudyMedia {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface CaseStudyResultItem {
  claim: string;
  detail: string;
}

export interface CaseStudyItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  role: string;
  timeline: string;
  label?: string;
  cardProblem: string;
  cardResult: string;
  lead?: boolean;
  repoUrl?: string;
  cardImage?: CaseStudyMedia;
  summary: string;
  myRole?: string;
  problem: string;
  whatILearned: string;
  optionsAndDecision?: string;
  media: CaseStudyMedia[];
  results: CaseStudyResultItem[];
  nextStep?: string;
  hasCohortExplorer?: boolean;
  datasetNotice?: string;
}

export type ProjectItem = CaseStudyItem;

export const projects: CaseStudyItem[] = [
  {
    id: "su-app-retention",
    slug: "su-app-retention",
    title: "SU App: Fixing Low-Balance Drop-Offs",
    shortTitle: "SU App",
    role: "Product Lead, SU App (SUTT)",
    timeline: "Sept 2025 – Sept 2026",
    lead: true,
    cardProblem:
      "Weekly repeat usage dipped after signups and fest spikes on our campus payments app.",
    cardResult: `Traced ${VERIFIED_METRICS.suApp.checkoutDropOff} checkout drop-off to low wallet balances; quick-pay nudges lifted weekly repeat transactions by ${VERIFIED_METRICS.suApp.repeatTxnLift} in live A/B tests.`,
    summary: `SU App handles everyday dining, outlet, and fest payments for ${VERIFIED_METRICS.suApp.students} BITS Pilani students (${VERIFIED_METRICS.suApp.annualTransactions} annually), but repeat usage dropped after initial signups and fest bursts. I grouped transaction logs into RFM cohorts, traced ${VERIFIED_METRICS.suApp.checkoutDropOff} checkout drop-offs to low wallet balances, and shipped churn-triggered quick-pay nudges. Live A/B tests lifted weekly repeat transactions by ${VERIFIED_METRICS.suApp.repeatTxnLift}.`,
    myRole:
      "I owned retention strategy, funnel and RFM cohort analysis, churn risk modeling, and A/B nudge test design for SU App as Product Lead.",
    problem: `Students used SU App heavily during onboarding and BOSM fest spikes, then quietly stopped opening it in normal weeks. With ${VERIFIED_METRICS.suApp.annualTransactions} in yearly volume across ${VERIFIED_METRICS.suApp.students} students, even a small drop in weekly repeat usage meant meaningful lost convenience at campus outlets.`,
    whatILearned: `I pulled transaction logs and grouped ${VERIFIED_METRICS.suApp.students} students into four behavioral RFM cohorts. Funnel review traced ${VERIFIED_METRICS.suApp.checkoutDropOff} checkout drop-off specifically to low wallet balances after small food purchases — daily regulars didn't need more reminders, while low-balance wallets drifted out of habit.`,
    media: [],
    results: [
      {
        claim: `${VERIFIED_METRICS.suApp.repeatTxnLift} weekly repeat transactions`,
        detail: "Observed in live A/B tests comparing churn-triggered quick-pay nudges against baseline messaging.",
      },
      {
        claim: `${VERIFIED_METRICS.suApp.checkoutDropOff} checkout drop-off isolated`,
        detail: "Attributed to low wallet balances after analyzing funnel and RFM cohorts across campus transactions.",
      },
      {
        claim: `${VERIFIED_METRICS.suApp.annualTransactions} annual transaction volume`,
        detail: `Platform scale across ${VERIFIED_METRICS.suApp.students} students where the retention strategy ran.`,
      },
    ],
    nextStep:
      "Convert BOSM fest top-ups into regular weekday buyers using post-event prompts tuned by repeat likelihood.",
    hasCohortExplorer: true,
  },
  {
    id: "studydeck-relaunch",
    slug: "studydeck-relaunch",
    title: "StudyDeck 2.0: Campus Platform Relaunch",
    shortTitle: "StudyDeck 2.0",
    role: "Project Head",
    timeline: "BITS Pilani Campus Relaunch",
    cardProblem:
      "The first version had low organic adoption because students defaulted to scattered Drive links.",
    cardResult: `Interviewed ${VERIFIED_METRICS.studydeck.studentsInterviewed} students, fixed onboarding, and relaunched — active users grew ${VERIFIED_METRICS.studydeck.activeUsersMultiple} (${VERIFIED_METRICS.studydeck.activeUsersBefore} to ${VERIFIED_METRICS.studydeck.activeUsersAfter}).`,
    summary: `StudyDeck's first launch stalled despite useful course material. I interviewed ${VERIFIED_METRICS.studydeck.studentsInterviewed} students, found poor onboarding and unclear positioning were keeping them on shared Drive folders, and relaunched around PYQs, lectures, Timetable Creator, and Resume Building. Active users grew ${VERIFIED_METRICS.studydeck.activeUsersMultiple}, from ${VERIFIED_METRICS.studydeck.activeUsersBefore} to ${VERIFIED_METRICS.studydeck.activeUsersAfter}.`,
    myRole:
      "I led the campus relaunch as Project Head: running student interviews, repositioning the core exam-prep pitch, simplifying first-run onboarding, and timing outreach around semester exams.",
    problem:
      "The first version of StudyDeck launched with course files on campus, but organic adoption stayed low because students stuck to existing Google Drive folders they already knew.",
    whatILearned: `I interviewed ${VERIFIED_METRICS.studydeck.studentsInterviewed} students preparing for exams. They were not rejecting the product for missing features; poor onboarding and a vague pitch made it unclear why switching right before a test saved time.`,
    media: [],
    results: [
      {
        claim: `${VERIFIED_METRICS.studydeck.activeUsersMultiple} active user growth`,
        detail: `Grew from ${VERIFIED_METRICS.studydeck.activeUsersBefore} to ${VERIFIED_METRICS.studydeck.activeUsersAfter} active users following the campus relaunch.`,
      },
      {
        claim: `${VERIFIED_METRICS.studydeck.studentsInterviewed} student interviews`,
        detail: "Qualitative interviews that surfaced onboarding friction before rewriting messaging.",
      },
    ],
    nextStep:
      "Track repeat activation across incoming cohorts during freshman onboarding and mid-semester exams.",
  },
  {
    id: "agrigyan-mvp",
    slug: "agrigyan-mvp",
    title: "AgriGyan: Hyper-Local Crop Advisory MVP",
    shortTitle: "AgriGyan",
    role: "SusMafia Cohort Project",
    timeline: "Mar 2025",
    cardProblem:
      "Smallholder farmers dealt with input guesswork and crop-insurance exclusion.",
    cardResult: `Interviewed ${VERIFIED_METRICS.agrigyan.farmersInterviewed} farmers; ${VERIFIED_METRICS.agrigyan.pilotWillingnessShare} of ${VERIFIED_METRICS.agrigyan.mvpFarmersTested} farmers tested expressed willingness to pilot the MVP.`,
    summary: `Smallholder farmers struggled with mismatched seeds and fertilizers and limited access to crop insurance. Over ${VERIFIED_METRICS.agrigyan.interviewDays} days I interviewed ${VERIFIED_METRICS.agrigyan.farmersInterviewed} farmers, built an MVP offering season and land-type climate, seed, and fertilizer advisories, and tested it with ${VERIFIED_METRICS.agrigyan.mvpFarmersTested} farmers. ${VERIFIED_METRICS.agrigyan.pilotWillingnessShare} expressed stated willingness to pilot (not live paid demand).`,
    problem:
      "Generic weather alerts did not help smallholder farmers pick the right seeds or fertilizer for their specific land, and applying for crop insurance stayed hard to navigate.",
    whatILearned: `In ${VERIFIED_METRICS.agrigyan.interviewDays}-day field interviews with ${VERIFIED_METRICS.agrigyan.farmersInterviewed} smallholder farmers, ${VERIFIED_METRICS.agrigyan.inputGuessworkShare} cited input guesswork and crop-insurance exclusion as the real blockers — rather than a lack of general weather updates.`,
    media: [],
    results: [
      {
        claim: `${VERIFIED_METRICS.agrigyan.pilotWillingnessShare} stated willingness to pilot`,
        detail: `Reported by ${VERIFIED_METRICS.agrigyan.mvpFarmersTested} farmers shown the MVP prototype. This is stated interest, not verified adoption or revenue.`,
      },
      {
        claim: `${VERIFIED_METRICS.agrigyan.inputGuessworkShare} cited input & insurance gaps`,
        detail: `Across ${VERIFIED_METRICS.agrigyan.farmersInterviewed} smallholder farmers interviewed over ${VERIFIED_METRICS.agrigyan.interviewDays} days.`,
      },
    ],
    nextStep:
      "Test simple vernacular SMS or WhatsApp check-ins with local farmer collectives and agri-insurance partners.",
  },
  {
    id: "customer-intelligence",
    slug: "customer-intelligence",
    title: "Customer Intelligence & Retention Analytics",
    shortTitle: "Customer Intelligence",
    role: "Independent Project",
    timeline: "Public Dataset · REES46",
    label: "Independent project on a public e-commerce dataset (REES46)",
    datasetNotice: `Built on REES46, a public e-commerce clickstream dataset (${VERIFIED_METRICS.customerIntel.events} events across ${VERIFIED_METRICS.customerIntel.users} users). The +${VERIFIED_METRICS.customerIntel.simulatedNetLift} figure is an offline policy simulation, not real revenue.`,
    cardProblem:
      "Sending promotions to every visitor wastes spend when over 80% browse and buy nothing.",
    cardResult: `Built RFM segments, ${VERIFIED_METRICS.customerIntel.aucLightGbm} AUC churn model, CUPED (${VERIFIED_METRICS.customerIntel.cupedVarianceReduction} variance cut), and +${VERIFIED_METRICS.customerIntel.simulatedNetLift} offline simulation.`,
    cardImage: {
      src: "/projects/customer-seg/segment_outcomes.png",
      alt: "Out-of-time behavioral customer segment outcomes across 7 K-Means clusters on REES46",
      caption:
        "Seven customer segments verified out of time on the public REES46 dataset.",
      width: 1784,
      height: 1482,
    },
    repoUrl: "https://github.com/okBhavya/Customer-Segmentation",
    summary: `This independent project uses the public REES46 e-commerce dataset (${VERIFIED_METRICS.customerIntel.events} events, ${VERIFIED_METRICS.customerIntel.users} users) to show how storefronts can stop blasting promotions to non-buyers. I built DuckDB out-of-time pipelines, ${VERIFIED_METRICS.customerIntel.segmentsCount} behavioral RFM segments, a calibrated LightGBM churn model, a LambdaRank banner ranker, and CUPED variance sizing. An offline policy simulation suppressing unprofitable touches estimated +${VERIFIED_METRICS.customerIntel.simulatedNetLift} net lift (not live revenue).`,
    problem:
      "When storefronts message every shopper identically, budget gets wasted on low-intent browsers. In the public REES46 logs, over 80% of visitors browse without purchasing.",
    whatILearned: `Loading ${VERIFIED_METRICS.customerIntel.events} events (${VERIFIED_METRICS.customerIntel.users} users) into DuckDB with strict 10-day lookback and 7-day forward windows prevented future label leakage. View-to-cart conversion was ${VERIFIED_METRICS.customerIntel.viewToCart}, and the top buyer tier drove ${VERIFIED_METRICS.customerIntel.topTierTestRevenueShare} of test-period revenue.`,
    media: [
      {
        src: "/projects/customer-seg/segment_outcomes.png",
        alt: "Behavioral customer segment outcomes across 7 K-Means clusters",
        caption: `Seven segments verified out of time (top buyer tier drives ${VERIFIED_METRICS.customerIntel.topTierTestRevenueShare} of test revenue).`,
        width: 1784,
        height: 1482,
      },
      {
        src: "/projects/customer-seg/nba_policy_simulation.png",
        alt: "Next-Best-Action expected value offline policy simulation chart",
        caption: `Offline simulation suppressing promo touches when contact cost exceeds expected return (+${VERIFIED_METRICS.customerIntel.simulatedNetLift} simulated EV, not real revenue).`,
        width: 1350,
        height: 750,
      },
      {
        src: "/projects/customer-seg/power_curve.png",
        alt: "Statistical power and MDE curve with CUPED variance reduction",
        caption: `CUPED pre-period adjustment reduced required metric variance by ${VERIFIED_METRICS.customerIntel.cupedVarianceReduction}.`,
        width: 1050,
        height: 750,
      },
    ],
    results: [
      {
        claim: `${VERIFIED_METRICS.customerIntel.aucLightGbm} vs ${VERIFIED_METRICS.customerIntel.aucBaseline} ROC-AUC`,
        detail: "Calibrated LightGBM propensity model over the RFM baseline on out-of-time splits.",
      },
      {
        claim: `-${VERIFIED_METRICS.customerIntel.cupedVarianceReduction} A/B variance (CUPED)`,
        detail: "Pre-period spend adjustment (1.21x effective sample size). Note: CUPED was used on this public dataset project, not SU App.",
      },
      {
        claim: `+${VERIFIED_METRICS.customerIntel.simulatedNetLift} offline policy simulation`,
        detail: "Simulated expected-value lift from suppressing negative-margin promo touches. Not live revenue.",
      },
      {
        claim: `${VERIFIED_METRICS.customerIntel.ndcgLift} NDCG@10 banner ranking`,
        detail: `LambdaRank evaluated across ${VERIFIED_METRICS.customerIntel.bannersRanked} category banners; backed by ${VERIFIED_METRICS.customerIntel.pytestChecks} pytest checks.`,
      },
    ],
    nextStep:
      "Connect an expected-value contact gate to live CRM triggers for a randomized holdout test.",
  },
];
