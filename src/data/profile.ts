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
  socials: SocialLink[];
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://www.bhavya.me";

export const profileConfig: ProfileConfig = {
  name: "Bhavya Gupta",
  firstName: "Bhavya",
  roleTitle: "GTM, Growth & Forward Deployed Roles (BITS Pilani CS '27)",
  statusPill:
    "BITS Pilani CS '27 · Open to GTM, Growth & Forward Deployed roles (May '27 grad)",
  heroHeadline:
    "I talk to users, find where growth stalls, and ship the fix.",
  heroSubheadline:
    "I've scoped 17+ hospital workflows with clients, owned retention on a ₹12 Cr+ campus app, and queried 42.4M user events in DuckDB to test what keeps people coming back.",
  positioningStatement:
    "CS student at BITS Pilani who works on GTM, lifecycle retention, and hands-on product rollouts.",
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
      "Taught Class 12 Math to students from underprivileged backgrounds in Pilani, helping them score 75%+ in board exams.",
  },
  heroProofMetrics: [
    {
      id: "su-app-txns",
      value: "₹12 Cr+",
      label: "Annual campus app spend",
      detail: "Owned retention across 5,000+ students",
      href: "#case-studies",
    },
    {
      id: "events-modeled",
      value: "42.4M",
      label: "User events analyzed",
      detail: "Built RFM tiers, churn models & CUPED tests",
      href: "/projects/customer-intelligence",
    },
    {
      id: "schools-reached",
      value: "16,000+",
      label: "Public schools live",
      detail: "Rolled out AI search & QA tooling at KITE",
      href: "#experience",
    },
    {
      id: "alumni-raised",
      value: "₹7 Lakhs",
      label: "Alumni sponsorships raised",
      detail: "Managed a 45-person outbound team",
      href: "#experience",
    },
    {
      id: "hospital-workflows",
      value: "17+",
      label: "Hospital workflows scoped",
      detail: "Shipped NLP pipelines into 9 dashboards",
      href: "#experience",
    },
  ],
  valuePillars: [
    {
      id: "discovery-relaunch",
      eyebrow: "01 · Launches",
      title: "Customer discovery & relaunches",
      description:
        "Most launches stall because visitors don't see why they should switch. I interview users directly, rewrite the pitch around a clear job, and simplify first-run onboarding.",
      proofTags: ["StudyDeck 2.0", "AgriGyan MVP", "Vitalize Scoping"],
      accent: "emerald",
    },
    {
      id: "lifecycle-experimentation",
      eyebrow: "02 · Retention",
      title: "Cohorts, churn & experiments",
      description:
        "Once people try a product, the leak shifts downstream. I pull raw transaction or event logs into SQL and Python, build RFM cohorts and churn scores, and run clean A/B or CUPED tests.",
      proofTags: ["SU App (₹12 Cr+)", "42.4M Events", "CUPED Testing"],
      accent: "slate",
    },
    {
      id: "partnerships-rollouts",
      eyebrow: "03 · Field Rollouts",
      title: "Stakeholders, outreach & shipping",
      description:
        "Good tooling sits unused without adoption work. Whether it's hospital clinicians at Vitalize, state QA teams across 16,000+ schools, or 45 students running alumni outreach, I stay close until it lands.",
      proofTags: ["KITE (16,000+ Schools)", "Dept. of Legacy (45)", "Vitalize FDE"],
      accent: "amber",
    },
  ],
  socials: [
    {
      id: "email",
      label: "Email",
      handle: "f20230494@pilani.bits-pilani.ac.in",
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=f20230494@pilani.bits-pilani.ac.in",
      description:
        "Best way to reach me about GTM, growth, product marketing, or FDE roles.",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/bhavya-gupta-5122861ba",
      href: "https://www.linkedin.com/in/bhavya-gupta-5122861ba/",
      description:
        "Full timeline, campus leadership work, and recent growth projects.",
    },
    {
      id: "github",
      label: "GitHub",
      handle: "@okBhavya",
      href: "https://github.com/okBhavya",
      description:
        "Code behind the 42.4M-event DuckDB analytics repo and data tools.",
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
