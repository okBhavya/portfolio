export interface SocialLink {
  id: "email" | "linkedin" | "github";
  label: string;
  handle: string;
  href: string;
  description: string;
}

export interface ProofMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
  href: string;
}

export interface ValuePillar {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  proofTags: string[];
  accent: "emerald" | "slate" | "amber";
}

export interface GtmPlaybookStep {
  id: string;
  step: string;
  shortTitle: string;
  title: string;
  summary: string;
  keyQuestion: string;
  proofExample: string;
}

export interface ProfileConfig {
  name: string;
  firstName: string;
  roleTitle: string;
  statusPill: string;
  heroHeadline: string;
  heroSubheadline: string;
  positioningStatement: string;
  email: string;
  phone: string;
  location: string;
  resumeUrl: string;
  education: {
    institution: string;
    shortName: string;
    degree: string;
    period: string;
    location: string;
    coursework: string;
  };
  community: {
    organization: string;
    role: string;
    period: string;
    impact: string;
  };
  heroProofMetrics: ProofMetric[];
  valuePillars: ValuePillar[];
  gtmPlaybookFlow: GtmPlaybookStep[];
  socials: SocialLink[];
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://www.bhavya.me";

export const profileConfig: ProfileConfig = {
  name: "Bhavya Gupta",
  firstName: "Bhavya",
  roleTitle: "Technical GTM Operator — Growth, Lifecycle & Forward Deployed",
  statusPill:
    "BITS Pilani CS '27 · Open to GTM, Growth & Forward Deployed Roles (May '27 Grad)",
  heroHeadline:
    "Turning technical products into measurable market traction.",
  heroSubheadline:
    "I bridge customer discovery, lifecycle experimentation, and hands-on AI/data execution to launch products, remove adoption bottlenecks, and compound retention.",
  positioningStatement:
    "Technical GTM operator bridging customer discovery, data-backed retention, and hands-on technical execution.",
  email: "f20230494@pilani.bits-pilani.ac.in",
  phone: "+91-9530382520",
  location: "Pilani, India",
  resumeUrl: "/Bhavya_GTMResume.pdf",
  education: {
    institution: "Birla Institute of Technology and Science (BITS), Pilani",
    shortName: "BITS Pilani",
    degree: "B.E. in Computer Science",
    period: "Aug 2023 – May 2027",
    location: "Pilani, India",
    coursework: "Relevant Coursework: Human-Computer Interaction",
  },
  community: {
    organization: "National Service Scheme (NSS School)",
    role: "Executive Committee Member",
    period: "Sep 2023 – Jul 2025",
    impact:
      "Mentored underprivileged Class 12 students in Mathematics, helping them score 75%+ in board exams.",
  },
  heroProofMetrics: [
    {
      id: "su-app-txns",
      value: "₹12 Cr+",
      label: "Annual transaction volume",
      detail: "Campus app with owned retention strategy",
      href: "#case-studies",
    },
    {
      id: "events-modeled",
      value: "42.4M",
      label: "eCommerce events modeled",
      detail: "Funnel, RFM & CUPED lift analysis",
      href: "/projects/customer-intelligence",
    },
    {
      id: "schools-reached",
      value: "16,000+",
      label: "Public schools reached",
      detail: "Stakeholder-led AI tool rollouts",
      href: "#experience",
    },
    {
      id: "alumni-raised",
      value: "₹7 Lakhs",
      label: "Alumni sponsorships raised",
      detail: "Leading a 45-member outreach team",
      href: "#experience",
    },
    {
      id: "hospital-workflows",
      value: "17+",
      label: "Hospital workflows streamlined",
      detail: "Deployed across 9 client dashboards",
      href: "#experience",
    },
  ],
  valuePillars: [
    {
      id: "discovery-relaunch",
      eyebrow: "01 · Positioning & Launch",
      title: "Discovery, Positioning & Relaunches",
      description:
        "Uncovering adoption friction through field research, repositioning stuck products, and orchestrating multi-channel launches that align real buyer pain with clear product value.",
      proofTags: ["StudyDeck 2.0", "AgriGyan MVP", "Vitalize Scoping"],
      accent: "emerald",
    },
    {
      id: "lifecycle-experimentation",
      eyebrow: "02 · Growth & Retention",
      title: "Lifecycle, Retention & Experimentation",
      description:
        "Turning raw behavioral data into RFM cohorts, churn propensity models, targeted nudges, and statistically rigorous A/B & CUPED tests to isolate incremental lift.",
      proofTags: ["SU App (₹12 Cr+)", "42.4M Event Analytics", "CUPED Sizing"],
      accent: "slate",
    },
    {
      id: "partnerships-rollouts",
      eyebrow: "03 · Forward Deployed GTM",
      title: "Partnerships, Outreach & Technical Rollouts",
      description:
        "Bridging stakeholders and production deployment — from scaling AI tools across 16,000+ schools to managing 45 people on sponsorship pipelines without waiting on engineering queues.",
      proofTags: ["KITE (16,000+ Schools)", "Dept. of Legacy (45)", "Vitalize FDE"],
      accent: "amber",
    },
  ],
  gtmPlaybookFlow: [
    {
      id: "discover",
      step: "01",
      shortTitle: "Field Discovery",
      title: "1. Diagnose Friction With Real Users",
      summary:
        "Audit stalled launches or opaque workflows directly through customer scoping, interviews, and funnel drop-off logs before changing messaging or shipping features.",
      keyQuestion:
        "Where do target users abandon or distrust the workflow, and what concrete outcome are they actually trying to buy?",
      proofExample:
        "Audited stalled StudyDeck 2.0 launch via student research; scoped 17+ hospital bottlenecks with Vitalize clients; ran 3-day farmer field surveys for AgriGyan.",
    },
    {
      id: "segment",
      step: "02",
      shortTitle: "Cohort & Funnel",
      title: "2. Segment Cohorts & Quantify Drop-Offs",
      summary:
        "Translate raw clickstreams and wallet logs into clean SQL/DuckDB funnels, RFM tiers, and churn propensity signals to isolate high-leverage audiences.",
      keyQuestion:
        "Which segment drives compounding retention versus silent low-balance churn or wasted outreach cost?",
      proofExample:
        "Segmented 5,000+ SU App students via RFM across ₹12 Cr+ annual transactions; modeled 42.4M eCommerce events across 3.02M users.",
    },
    {
      id: "experiment",
      step: "03",
      shortTitle: "Test & Position",
      title: "3. Ship Messaging, Onboarding & A/B Tests",
      summary:
        "Reposition value propositions, launch targeted lifecycle nudges, and evaluate causal impact using CUPED variance reduction and clean control groups.",
      keyQuestion:
        "Does the new positioning or nudge deliver measurable lift above natural repeat behavior?",
      proofExample:
        "Repositioned StudyDeck 2.0 as a unified exam prep hub; designed SU App low-balance nudges and CUPED power frameworks (-17.1% variance).",
    },
    {
      id: "deploy",
      step: "04",
      shortTitle: "Deploy & Scale",
      title: "4. Operationalize With Stakeholders & Code",
      summary:
        "Ship dashboards, RAG assistants, and automated extraction tools directly alongside non-technical stakeholders so rollout insights feed back into GTM velocity.",
      keyQuestion:
        "Can policy teams, clinicians, or donors adopt the workflow immediately without manual engineering babysitting?",
      proofExample:
        "Deployed LangChain RAG (-60% turnaround) & Streamlit QA dashboards (-70% effort) across 16,000+ schools at KITE; led 45-person BOSM outreach raising ₹7 Lakhs.",
    },
  ],
  socials: [
    {
      id: "email",
      label: "Email",
      handle: "f20230494@pilani.bits-pilani.ac.in",
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=f20230494@pilani.bits-pilani.ac.in",
      description:
        "Fastest way to reach me for GTM, Growth, Product Marketing, or Forward Deployed opportunities.",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/bhavya-gupta-5122861ba",
      href: "https://www.linkedin.com/in/bhavya-gupta-5122861ba/",
      description:
        "Career timeline, growth case studies, and BITS Pilani leadership work.",
    },
    {
      id: "github",
      label: "GitHub",
      handle: "@okBhavya",
      href: "https://github.com/okBhavya",
      description:
        "Underlying SQL/DuckDB analytics, RAG assistants, and technical implementations.",
    },
  ],
};

export function buildGmailComposeHref(
  email: string = profileConfig.email,
  subject = "",
  body = ""
): string {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: email,
  });
  if (subject.trim()) params.set("su", subject.trim().slice(0, 120));
  if (body.trim()) params.set("body", body.trim().slice(0, 1200));
  return `https://mail.google.com/mail/?${params.toString()}`;
}
