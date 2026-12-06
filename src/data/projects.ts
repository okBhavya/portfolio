export type CaseStudyVisualType =
  | "studydeck"
  | "su-app"
  | "customer-intel"
  | "agrigyan";

export interface CaseStudyMetric {
  label: string;
  value: string;
  context?: string;
}

export interface CaseStudyMedia {
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
}

export interface ExecutionStep {
  step: string;
  title: string;
  detail: string;
}

export interface CaseStudyItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  role: string;
  timeline: string;
  context: string;
  tags: string[];
  featured: boolean;
  repoUrl?: string;
  liveDemoUrl?: string;
  visualType: CaseStudyVisualType;
  contextProblem: string;
  insightDiscovery: string;
  gtmExecution: string;
  outcomeSummary: string;
  executionPipeline: ExecutionStep[];
  metrics: CaseStudyMetric[];
  media: CaseStudyMedia[];
  highlights: string[];
  methodologyNotes: string;
  nextSteps: string;
}

export type ProjectItem = CaseStudyItem;

export const projects: CaseStudyItem[] = [
  {
    id: "studydeck-relaunch",
    slug: "studydeck-relaunch",
    title: "StudyDeck 2.0: Campus Study Platform Relaunch",
    shortTitle: "StudyDeck 2.0",
    tagline:
      "The first launch stalled. I talked to students to see why, repackaged the pitch around exam prep, and ran a focused campus relaunch.",
    role: "GTM & Product Lead",
    timeline: "BITS Pilani Campus Launch",
    context: "Campus Study Platform · Repositioning & Distribution",
    tags: ["GTM Strategy", "Positioning", "User Research", "Onboarding"],
    featured: true,
    visualType: "studydeck",
    contextProblem:
      "StudyDeck 2.0 launched on campus with strong course content behind it, but organic adoption stayed flat as students defaulted back to scattered Google Drive links.",
    insightDiscovery:
      "I ran qualitative interviews and sat with students prepping for tests. They weren't rejecting the product over bugs; the pitch never made clear why switching from existing shared folders saved them time right before an exam.",
    gtmExecution:
      "Repositioned StudyDeck 2.0 from a generic file dump into one exam-prep hub combining PYQs, video lectures, and notes. Then ran a campus relaunch timed around exam weeks with tighter messaging and simpler first-run onboarding.",
    outcomeSummary:
      "Gave students one obvious reason to switch during exam weeks instead of pitching a vague feature list.",
    executionPipeline: [
      {
        step: "01",
        title: "Stalled Launch Audit",
        detail:
          "Interviewed students to see why first-time visitors bounced instead of browsing course folders.",
      },
      {
        step: "02",
        title: "Exam Prep Pitch",
        detail:
          "Repackaged the value prop around combining PYQs, video lectures, and notes in one screen.",
      },
      {
        step: "03",
        title: "Simpler Onboarding",
        detail:
          "Trimmed steps between landing on the homepage and opening relevant course material.",
      },
      {
        step: "04",
        title: "Campus Relaunch",
        detail:
          "Timed channel messaging across campus cohorts right ahead of quizzes and comprehensives.",
      },
    ],
    metrics: [
      {
        label: "Repositioning",
        value: "Unified Prep Hub",
        context: "PYQs, video lectures, and notes grouped by exam need",
      },
      {
        label: "Research",
        value: "Student Audits",
        context: "Qualitative interviews uncovering why v2 stalled",
      },
      {
        label: "Distribution",
        value: "Multi-Channel Push",
        context: "Messaging tuned to campus quiz cycles",
      },
      {
        label: "Activation",
        value: "Cleaner First Run",
        context: "Cut steps to reach relevant course docs",
      },
    ],
    media: [],
    highlights: [
      "Talked to stalled users before touching any code to fix the actual positioning miss.",
      "Anchored the pitch on immediate exam prep instead of listing generic site features.",
      "Matched channel timing and onboarding flow to real semester test deadlines.",
    ],
    methodologyNotes:
      "Qualitative student interviews, stalled-launch walkthroughs, and onboarding message testing.",
    nextSteps:
      "Measure repeat activation by semester cohort during incoming freshmen onboarding and mid-sems.",
  },
  {
    id: "su-app-retention",
    slug: "su-app-retention",
    title: "SU App (SUTT, BITS Pilani): Campus Retention Strategy",
    shortTitle: "SU App Retention",
    tagline:
      "Used RFM cohorts and churn propensity models across ₹12 Cr+ in annual transactions and 5,000+ students to target low-balance drop-offs.",
    role: "Product Lead, SU App (SUTT)",
    timeline: "Jul 2025 – Sept 2026",
    context: "Campus Payments App · 5,000+ Students",
    tags: ["Retention", "RFM Cohorts", "A/B Testing", "Product Lead"],
    featured: true,
    visualType: "su-app",
    contextProblem:
      "SU App processed INR 12 Cr+ a year across 5,000+ students, yet weekly repeat usage dropped quietly after initial signups and fest spikes.",
    insightDiscovery:
      "I pulled raw transaction logs and grouped all 5,000+ students into RFM cohorts. One pattern jumped out: once a student's balance dipped near zero after small food runs, they stopped opening the app completely.",
    gtmExecution:
      "Built logistic regression and gradient-boosted churn risk models to catch dropping balances early, then set up A/B tests comparing targeted top-up and payment nudges against baseline messaging to lift weekly repeat retention.",
    outcomeSummary:
      "Shifted campus messaging off generic blasts onto targeted payment nudges triggered when wallets approach zero.",
    executionPipeline: [
      {
        step: "01",
        title: "₹12 Cr+ Log Review",
        detail:
          "Mapped campus spend patterns, vendor concentration, and post-fest quiet weeks.",
      },
      {
        step: "02",
        title: "RFM Cohorts (5,000+)",
        detail:
          "Split students into Regulars, Vendor-Loyals, Fest Burst Users, and Low-Balance Drop-Offs.",
      },
      {
        step: "03",
        title: "Churn Risk Scoring",
        detail:
          "Trained logistic regression and GBDT baselines to catch wallets running dry.",
      },
      {
        step: "04",
        title: "A/B Payment Nudges",
        detail:
          "Tested timely recharge nudges aimed at lifting weekly repeat purchases.",
      },
    ],
    metrics: [
      {
        label: "Annual Volume",
        value: "₹12 Cr+",
        context: "Campus dining, outlet & fest payments",
      },
      {
        label: "Cohort Size",
        value: "5,000+ Students",
        context: "Segmented by RFM & vendor affinity",
      },
      {
        label: "Core Bottleneck",
        value: "Low-Balance Drop",
        context: "Wallets hitting zero caused silent churn",
      },
      {
        label: "Experiment Setup",
        value: "Churn-Triggered A/B",
        context: "Targeted top-up nudges for at-risk segments",
      },
    ],
    media: [],
    highlights: [
      "Analyzed ₹12 Cr+ of real campus wallet logs before picking an intervention.",
      "Left habitual daily buyers alone and focused payment nudges on low-balance wallets.",
      "Paired churn risk scores directly with clean A/B test groups.",
    ],
    methodologyNotes:
      "K-Means RFM clustering plus logistic regression and gradient-boosting churn models behind A/B nudge variants.",
    nextSteps:
      "Expand automated cross-vendor discovery prompts to convert BOSM fest top-ups into weekly buyers.",
  },
  {
    id: "customer-intelligence",
    slug: "customer-intelligence",
    title: "Customer Intelligence & Retention Analytics Engine",
    shortTitle: "Customer Intelligence",
    tagline:
      "Queried 42.4M eCommerce events across 3.02M users in DuckDB and Python to build RFM tiers, churn propensity models, and CUPED A/B tests.",
    role: "Analytics & Retention Modeling Lead",
    timeline: "Lifecycle Analytics Project",
    context: "REES46 42.4M-Event Logs · DuckDB + CUPED",
    tags: ["SQL", "DuckDB", "Python", "CUPED", "Lifecycle Analytics"],
    featured: true,
    repoUrl: "https://github.com/okBhavya/Customer-Segmentation",
    visualType: "customer-intel",
    contextProblem:
      "Storefronts waste campaign budget when promotions go out to everyone. Over 80% of site visitors browse and leave at $0, yet standard RFM quartiles rarely tell who is actually worth messaging.",
    insightDiscovery:
      "Loaded 42.4M eCommerce events across 3.02M users into DuckDB with strict 10-day lookback and 7-day forward windows so no future labels leaked into predictions.",
    gtmExecution:
      "Built 7 K-Means customer segments, calibrated LightGBM churn propensity models (0.682 vs 0.519 AUC), added an expected-value gate suppressing unprofitable touches (+$310,266 simulated net lift), ranked 239 category banners with LambdaRank (+2.58% NDCG@10), and added CUPED variance reduction (-17.1% variance) for faster A/B reads.",
    outcomeSummary:
      "Put funnel audits, propensity scoring, campaign cost gating, and CUPED sizing in one pipeline so teams test retention ideas faster without burning budget.",
    executionPipeline: [
      {
        step: "01",
        title: "DuckDB Funnel Audit",
        detail:
          "Processed 42.4M events (3.02M users) using clean 10-day lookback / 7-day forward splits.",
      },
      {
        step: "02",
        title: "RFM & Churn Models",
        detail:
          "Built 7 buyer cohorts and pushed churn/purchase ROC-AUC from 0.519 to 0.682.",
      },
      {
        step: "03",
        title: "Campaign Cost Gate",
        detail:
          "Withheld negative-margin promo touches in an offline policy simulation (+$310K EV).",
      },
      {
        step: "04",
        title: "CUPED A/B Sizing",
        detail:
          "Cut required experiment variance by 17.11% using pre-period buyer spend.",
      },
    ],
    metrics: [
      {
        label: "Events / Users",
        value: "42.4M / 3.02M",
        context: "165,647 items across 239 category banners",
      },
      {
        label: "Churn ROC-AUC",
        value: "0.682 vs 0.519",
        context: "Calibrated LightGBM over RFM baseline",
      },
      {
        label: "CUPED Variance",
        value: "-17.1% Variance",
        context: "1.21x effective sample size in A/B sizing",
      },
      {
        label: "Simulated NBA Lift",
        value: "+$310,266 EV",
        context: "Offline policy EV by dropping bad touches",
      },
    ],
    media: [
      {
        src: "/projects/customer-seg/segment_outcomes.png",
        alt: "Behavioral customer segment outcomes across 7 K-Means clusters",
        caption:
          "Seven customer segments verified out of time (top buyer tier drives 47.4% of test revenue).",
        width: 1784,
        height: 1482,
      },
      {
        src: "/projects/customer-seg/nba_policy_simulation.png",
        alt: "Next-Best-Action expected value policy simulation chart",
        caption:
          "Policy curve suppressing promo messages whenever marginal cost exceeds expected return.",
        width: 1350,
        height: 750,
      },
      {
        src: "/projects/customer-seg/power_curve.png",
        alt: "Statistical power and MDE curve with CUPED variance reduction",
        caption:
          "CUPED pre-period adjustment reduces required sample variance by 17.11%.",
        width: 1050,
        height: 750,
      },
    ],
    highlights: [
      "Backed by 37 pytest checks validating SQL-vs-pandas parity and shuffled-label leakage safety.",
      "Separates observational SNIPS banner estimates and offline EV simulation from live A/B claims.",
      "Directly compares campaign contact cost against expected cohort payoff.",
    ],
    methodologyNotes:
      "DuckDB SQL windowing, zero-inflated RFM binning, isotonic LightGBM calibration, SNIPS offline evaluation, and CUPED A/B sizing.",
    nextSteps:
      "Wire CRM triggers to the expected-value contact gate for a live randomized holdout test.",
  },
  {
    id: "agrigyan-mvp",
    slug: "agrigyan-mvp",
    title: "AgriGyan: Hyper-Local Crop Advisory MVP",
    shortTitle: "AgriGyan MVP",
    tagline:
      "Spent three days doing field surveys with smallholder farmers, then shaped an advisory MVP tying season and land inputs to crop insurance access.",
    role: "Product & Field Discovery",
    timeline: "Mar 2025 · SusMafia Cohort",
    context: "SusMafia Climate Tech Entrepreneur Cohort",
    tags: ["Customer Discovery", "Value Proposition", "0-to-1 MVP"],
    featured: true,
    visualType: "agrigyan",
    contextProblem:
      "Smallholder farmers deal with unpredictable seasonal yields, mismatched seeds and fertilizer for their plots, and heavy friction when applying for crop insurance.",
    insightDiscovery:
      "I ran 3-day on-ground surveys with smallholder farmers and learned generic weather alerts weren't useful. What mattered was plot-specific seed and fertilizer advice paired with an easier path to crop insurance coverage.",
    gtmExecution:
      "Built the AgriGyan MVP to deliver tailored climate, seed, and fertilizer guidance by season and land type, pitching the value directly around cutting seasonal yield risk and qualifying farmers for crop insurance.",
    outcomeSummary:
      "Went from three days of field interviews to a grounded 0-to-1 product scope and pitch inside the SusMafia Climate Tech cohort.",
    executionPipeline: [
      {
        step: "01",
        title: "3-Day Farm Surveys",
        detail:
          "Interviewed smallholder farmers on the ground about crop risks, inputs, and insurance barriers.",
      },
      {
        step: "02",
        title: "Gap Mapping",
        detail:
          "Pinpointed mismatches between standard recommendations and local soil or land conditions.",
      },
      {
        step: "03",
        title: "Advisory MVP",
        detail:
          "Scoped season and land-type recommendations across seeds, fertilizer, and weather.",
      },
      {
        step: "04",
        title: "Insurance Wedge",
        detail:
          "Framed the product around reducing seasonal risk and improving crop insurance access.",
      },
    ],
    metrics: [
      {
        label: "Field Discovery",
        value: "3-Day Surveys",
        context: "On-ground interviews directly with smallholder farmers",
      },
      {
        label: "Product Scope",
        value: "0-to-1 MVP",
        context: "Season & land-type climate, seed and fertilizer guidance",
      },
      {
        label: "Positioning",
        value: "Risk + Insurance",
        context: "Tied input advice to lower yield risk & insurance access",
      },
      {
        label: "Program",
        value: "SusMafia Cohort",
        context: "Climate Tech Entrepreneur sprint",
      },
    ],
    media: [],
    highlights: [
      "Validated input and insurance pain directly in field interviews before scoping the build.",
      "Anchored the pitch on tangible financial protection (crop insurance access) rather than abstract yield stats.",
      "Scoped season and land-type inputs so recommendations fit small plots cleanly.",
    ],
    methodologyNotes:
      "3-day qualitative on-ground farmer surveys paired with rapid 0-to-1 MVP scoping in the SusMafia Climate Tech cohort.",
    nextSteps:
      "Test vernacular SMS or WhatsApp check-ins with local farmer collectives and agri-insurance partners.",
  },
];
