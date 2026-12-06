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
    title: "StudyDeck 2.0 — Campus Study Platform GTM Relaunch",
    shortTitle: "StudyDeck 2.0 Relaunch",
    tagline:
      "Diagnosed a stalled campus platform launch via qualitative student research, repositioned around unified exam prep, and executed a multi-channel onboarding relaunch.",
    role: "GTM & Product Lead",
    timeline: "BITS Pilani Campus Launch",
    context: "Campus Study Platform · Repositioning & Distribution",
    tags: ["GTM Strategy", "Positioning", "User Research", "Onboarding"],
    featured: true,
    visualType: "studydeck",
    contextProblem:
      "StudyDeck 2.0 initially launched on campus with low organic adoption and stagnant repeat usage despite strong underlying academic content.",
    insightDiscovery:
      "Audited the stalled initial launch through qualitative student interviews and usage walkthroughs, discovering students did not see clear differentiation over scattered drive links or why they should switch mid-semester.",
    gtmExecution:
      "Repositioned StudyDeck 2.0 from a generic file repository into a unified exam prep hub combining previous-year question papers (PYQs), video lectures, and curated notes in one workflow, then executed a coordinated multi-channel campus relaunch with targeted messaging and streamlined first-run onboarding.",
    outcomeSummary:
      "Aligned product messaging directly to urgent exam-week student workflows, removing onboarding friction across campus distribution channels.",
    executionPipeline: [
      {
        step: "01",
        title: "Stalled Launch Audit",
        detail:
          "Conducted qualitative student discovery to trace why early visitors bounced before reaching exam assets.",
      },
      {
        step: "02",
        title: "Unified Prep Positioning",
        detail:
          "Reframed value prop around a single exam-prep workspace uniting PYQs, video lectures, and course notes.",
      },
      {
        step: "03",
        title: "Onboarding Simplification",
        detail:
          "Cut time-to-first-resource with course-first navigation tailored to immediate semester exam needs.",
      },
      {
        step: "04",
        title: "Multi-Channel Campus Rollout",
        detail:
          "Activated targeted student messaging timed around quiz and comprehensive exam cycles.",
      },
    ],
    metrics: [
      {
        label: "Strategic Reset",
        value: "Unified Prep Hub",
        context: "PYQs + video lectures + notes in one entry flow",
      },
      {
        label: "Discovery Method",
        value: "Qualitative Audit",
        context: "Direct student interviews identifying adoption barriers",
      },
      {
        label: "Activation Lever",
        value: "Streamlined Flow",
        context: "Targeted messaging + frictionless exam onboarding",
      },
      {
        label: "Primary Focus",
        value: "Organic Adoption",
        context: "Turned stalled v2 rollout into an exam-cycle utility",
      },
    ],
    media: [],
    highlights: [
      "Audited why an engineering-complete campus product failed initial adoption before changing product surface.",
      "Anchored positioning in specific student urgency (PYQs + lectures + notes together) rather than feature lists.",
      "Coordinated messaging across campus distribution channels matched to academic prep calendars.",
    ],
    methodologyNotes:
      "Qualitative launch audit combining structured student usability conversations, activation flow walkthroughs, and messaging iteration.",
    nextSteps:
      "Track longitudinal course-level activation cohorts across incoming freshmen orientation and mid-semester exam peaks.",
  },
  {
    id: "su-app-retention",
    slug: "su-app-retention",
    title: "SU App (SUTT, BITS Pilani) — Lifecycle & Retention Strategy",
    shortTitle: "SU App Retention",
    tagline:
      "Owned retention strategy across ₹12 Cr+ in annual campus transactions and 5,000+ students using RFM cohorts, churn propensity modeling, and A/B payment nudges.",
    role: "Product Lead, SU App (SUTT)",
    timeline: "Jul 2025 – Sept 2026",
    context: "Campus Payments Super-App · 5,000+ Active Students",
    tags: ["Retention", "RFM Cohorts", "A/B Testing", "Product Lead"],
    featured: true,
    visualType: "su-app",
    contextProblem:
      "SU App processed INR 12 Cr+ in annual campus transactions across 5,000+ students, yet wallet engagement dropped silently due to low-balance friction and uneven repeat-usage habits.",
    insightDiscovery:
      "Analyzed raw campus wallet and vendor transaction logs to segment 5,000+ students into RFM (Recency, Frequency, Monetary) and vendor-affinity cohorts, isolating zero/near-zero balance depletion as a primary precursor to weekly drop-off.",
    gtmExecution:
      "Partnered across product and engineering to build logistic regression and gradient-boosting churn propensity scores, then designed controlled A/B experiments delivering targeted top-up and vendor-affinity payment nudges precisely to at-risk segments.",
    outcomeSummary:
      "Replaced blanket campus notifications with cohort-targeted lifecycle interventions calibrated to lift weekly repeat retention.",
    executionPipeline: [
      {
        step: "01",
        title: "₹12 Cr+ Log Audit",
        detail:
          "Mapped campus-wide spend frequency, vendor concentration, and post-event inactivity windows.",
      },
      {
        step: "02",
        title: "RFM Cohorting (5,000+)",
        detail:
          "Segmented students into Regulars, Vendor-Loyals, Fest Burst Users, and Low-Balance Churn Risks.",
      },
      {
        step: "03",
        title: "Churn Propensity Models",
        detail:
          "Scored wallet depletion trajectories using logistic regression and GBDT baselines.",
      },
      {
        step: "04",
        title: "A/B Nudge Rollout",
        detail:
          "Tested targeted low-balance recharge and vendor reminders to lift weekly repeat transactions.",
      },
    ],
    metrics: [
      {
        label: "Annual Transaction Scale",
        value: "₹12 Cr+",
        context: "Campus payments, dining & fest transactions",
      },
      {
        label: "Users Segmented",
        value: "5,000+ Students",
        context: "4 distinct RFM & vendor-affinity behavioral cohorts",
      },
      {
        label: "Root Bottleneck",
        value: "Low-Balance Churn",
        context: "Pre-abandonment wallet depletion signal",
      },
      {
        label: "Growth Mechanism",
        value: "Churn-Triggered A/B",
        context: "Targeted top-up nudges vs blanket messaging",
      },
    ],
    media: [],
    highlights: [
      "Engineered behavioral RFM + vendor-affinity features across ₹12 Cr+ in real student transaction logs.",
      "Focused intervention budget on low-balance churn risks instead of spamming habitual daily buyers.",
      "Paired propensity modeling directly with controlled A/B rollout hypotheses.",
    ],
    methodologyNotes:
      "Behavioral cohorting via K-Means on normalized RFM metrics plus supervised logistic regression and GBDT propensity ranking validated before experiment deployment.",
    nextSteps:
      "Expand automated cross-vendor discovery prompts from BOSM burst cohorts into steady semester retention.",
  },
  {
    id: "customer-intelligence",
    slug: "customer-intelligence",
    title: "Customer Intelligence & Retention Analytics Engine",
    shortTitle: "Customer Intelligence",
    tagline:
      "Modeled 42.4M eCommerce events across 3.02M users in DuckDB & Python with RFM cohorts, churn propensity, LambdaRank, and CUPED A/B testing frameworks.",
    role: "Growth Analytics & ML Lead",
    timeline: "Lifecycle Analytics Project",
    context: "REES46 42.4M-Event Clickstream · DuckDB + CUPED",
    tags: ["SQL", "DuckDB", "Python", "CUPED", "Lifecycle Analytics"],
    featured: true,
    repoUrl: "https://github.com/okBhavya/Customer-Segmentation",
    visualType: "customer-intel",
    contextProblem:
      "High-traffic digital storefronts bleed retention spend when naive targeting blasts promotions to zero-intent browsers (~80%+ zero spend) without measuring incremental margin or statistical lift.",
    insightDiscovery:
      "Ingested 42.4M raw clickstream events across 3.02M users into DuckDB to trace strict lookback/forward funnel drop-offs, uncovering where traditional RFM quartiles break on browse-heavy traffic and isolating true churn risk signals.",
    gtmExecution:
      "Built leakage-audited behavioral features, calibrated LightGBM churn/propensity models (0.682 vs 0.519 ROC-AUC), an expected-value treatment gate suppressing negative-ROI touches (+$310,266 simulated EV), LambdaRank category banner personalization (+2.58% NDCG@10), and CUPED A/B variance reduction (-17.1% variance) to cut required test traffic.",
    outcomeSummary:
      "Delivered a complete analytics-to-campaign playbook showing exactly which user cohorts justify lifecycle spend and how to measure lift faster.",
    executionPipeline: [
      {
        step: "01",
        title: "DuckDB Funnel Audit",
        detail:
          "Processed 42.4M events (3.02M users) with strict 10-day lookback / 7-day forward windows.",
      },
      {
        step: "02",
        title: "RFM & Churn Propensity",
        detail:
          "Segmented 7 K-Means cohorts and lifted purchase/churn ROC-AUC from 0.519 to 0.682.",
      },
      {
        step: "03",
        title: "EV Contact Gating",
        detail:
          "Withheld unprofitable promo touches via Next-Best-Action expected-value policy (+$310K EV sim).",
      },
      {
        step: "04",
        title: "CUPED A/B Framework",
        detail:
          "Cut required experiment variance by 17.11% using pre-period spend covariates.",
      },
    ],
    metrics: [
      {
        label: "Events / Users Modeled",
        value: "42.4M / 3.02M",
        context: "165,647 SKUs across 239 category banners",
      },
      {
        label: "Churn ROC-AUC Lift",
        value: "0.682 vs 0.519",
        context: "Calibrated LightGBM vs RFM heuristic baseline",
      },
      {
        label: "CUPED Variance Cut",
        value: "-17.1% Variance",
        context: "1.21x effective sample size for faster A/B reads",
      },
      {
        label: "Simulated NBA Value",
        value: "+$310,266 EV",
        context: "Counterfactual net lift by pruning bad touches",
      },
    ],
    media: [
      {
        src: "/projects/customer-seg/segment_outcomes.png",
        alt: "Behavioral customer segment outcomes across 7 K-Means clusters",
        caption:
          "Seven behavioral customer archetypes validated out-of-time (top buyer tier drives 47.4% of test revenue).",
        width: 1784,
        height: 1482,
      },
      {
        src: "/projects/customer-seg/nba_policy_simulation.png",
        alt: "Next-Best-Action expected value policy simulation chart",
        caption:
          "Next-Best-Action policy curve gating campaign contacts whenever marginal promo cost exceeds expected return.",
        width: 1350,
        height: 750,
      },
      {
        src: "/projects/customer-seg/power_curve.png",
        alt: "Statistical power and MDE curve with CUPED variance reduction",
        caption:
          "CUPED pre-period spend adjustment trims required sample size by 17.11% for the same minimum detectable lift.",
        width: 1050,
        height: 750,
      },
    ],
    highlights: [
      "37 automated unit checks verifying SQL-vs-pandas parity and shuffled-label leakage immunity.",
      "Quantifies where offline SNIPS observational ranking and simulated EV require randomized A/B gating.",
      "Directly ties cohort predictions to marketing cost-per-contact economics.",
    ],
    methodologyNotes:
      "Out-of-time 10-day / 7-day snapshots in DuckDB, isotonic LightGBM probability calibration, counterfactual SNIPS banner ranking, and CUPED variance adjustment.",
    nextSteps:
      "Plug live CRM trigger endpoints into the Next-Best-Action expected-value gate for randomized holdout validation.",
  },
  {
    id: "agrigyan-mvp",
    slug: "agrigyan-mvp",
    title: "AgriGyan — Hyper-Local Crop Advisory MVP",
    shortTitle: "AgriGyan Crop MVP",
    tagline:
      "Ran 3-day on-ground field discovery with smallholder farmers and built a hyper-local seed, fertilizer, climate, and insurance advisory MVP (SusMafia Cohort).",
    role: "Product & Customer Discovery Lead",
    timeline: "Mar 2025 · Climate Tech Cohort",
    context: "SusMafia Climate Tech Entrepreneur Cohort",
    tags: ["Customer Discovery", "Value Proposition", "0-to-1 MVP"],
    featured: true,
    visualType: "agrigyan",
    contextProblem:
      "Smallholder farmers faced opaque seasonal yield risks, mismatched seed and fertilizer inputs for their land plots, and steep barriers to accessing crop insurance coverage.",
    insightDiscovery:
      "Conducted 3-day on-ground field surveys directly with smallholder farmers, validating that buyers did not want generic weather apps — they needed parcel-specific input decisions linked cleanly to risk reduction and insurance eligibility.",
    gtmExecution:
      "Designed the AgriGyan MVP delivering tailored climate, seed, and fertilizer recommendations segmented by season and land type, and positioned the core value proposition around cutting seasonal yield risk and unlocking smallholder crop insurance access.",
    outcomeSummary:
      "Moved from raw rural customer discovery to a grounded 0-to-1 product scope and differentiated value proposition inside the SusMafia Climate Tech cohort.",
    executionPipeline: [
      {
        step: "01",
        title: "3-Day Field Surveys",
        detail:
          "Interviewed smallholder farmers on-ground to validate input mistakes and crop insurance friction.",
      },
      {
        step: "02",
        title: "Land & Season Synthesis",
        detail:
          "Mapped soil, rainfall timing, and fertilizer variance to recurring yield loss triggers.",
      },
      {
        step: "03",
        title: "Tailored Advisory MVP",
        detail:
          "Scoped localized climate, seed, and fertilizer recommendations tailored per season and land type.",
      },
      {
        step: "04",
        title: "Insurance Value Prop",
        detail:
          "Positioned the platform around de-risking yields and bridging crop insurance enrollment.",
      },
    ],
    metrics: [
      {
        label: "Primary Research",
        value: "3-Day Fieldwork",
        context: "On-ground interviews directly with smallholder farmers",
      },
      {
        label: "Core Delivery",
        value: "0-to-1 MVP",
        context: "Season + land-type seed, climate & fertilizer engine",
      },
      {
        label: "Wedge Value Prop",
        value: "Yield + Insurance",
        context: "De-risks seasonal output & lowers insurance friction",
      },
      {
        label: "Cohort Validation",
        value: "SusMafia Cohort",
        context: "Climate Tech Entrepreneur accelerator sprint",
      },
    ],
    media: [],
    highlights: [
      "Validated willingness-to-adopt directly with smallholder buyers on the ground before scoping features.",
      "Anchored positioning on financial risk protection (crop insurance access) rather than abstract agronomy metrics.",
      "Built hyper-local season and land-type recommendation logic for immediate field utility.",
    ],
    methodologyNotes:
      "3-day qualitative farmer interviews combined with rapid iterative product prototyping under the SusMafia Climate Tech Entrepreneur Cohort.",
    nextSteps:
      "Pilot SMS/WhatsApp vernacular advisory workflows with FPO partners and agri-insurance distributors.",
  },
];
