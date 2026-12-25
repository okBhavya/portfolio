export interface SocialLink {
  id: "email" | "linkedin" | "github" | "instagram";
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

export const SITE_DESCRIPTION =
  "BITS Pilani CS '27 targeting Product, GTM, Growth & Forward Deployed roles. Scoped 17+ hospital workflows, led ₹12 Cr+ app retention, analyzed 42.4M events.";

export const profileConfig: ProfileConfig = {
  name: "Bhavya Gupta",
  firstName: "Bhavya",
  roleTitle: "Product, GTM & Growth | BITS Pilani CS '27",
  heroHeadline:
    "I talk to users, find what's stuck, and ship product & GTM fixes.",
  heroSubheadline:
    "Final-year CSE student at BITS Pilani driven by creativity, innovation, and a strong bias for action, building bold ideas into real-world solutions.",
  positioningStatement:
    "BITS Pilani CS '27 working on product management, go-to-market launches, user discovery, and lifecycle analytics.",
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
    coursework: "Relevant Coursework: Human-Computer Interaction, DBMS, Combinatorial Maths",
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
      label: "Campus app spend owned",
      detail: "Product & retention across 5,000+ students",
      href: "#case-studies",
    },
    {
      id: "events-modeled",
      value: "42.4M",
      label: "User events queried",
      detail: "RFM cohorts, churn models & CUPED tests",
      href: "/projects/customer-intelligence",
    },
    {
      id: "schools-reached",
      value: "16,000+",
      label: "Public schools live",
      detail: "AI search & QA dashboards rolled out at KITE",
      href: "#experience",
    },
    {
      id: "alumni-raised",
      value: "₹7 Lakhs",
      label: "Alumni sponsorships closed",
      detail: "Led a 45-person outbound outreach team",
      href: "#experience",
    },
    {
      id: "hospital-workflows",
      value: "17+",
      label: "Hospital workflows fixed",
      detail: "Client scoping & ML shipped to 9 dashboards",
      href: "#experience",
    },
  ],
  valuePillars: [
    {
      id: "discovery-relaunch",
      eyebrow: "01 · Product & Positioning",
      title: "User research, specs & relaunches",
      description:
        "Most stuck products don't need extra features; they need clearer product framing. I interview users directly, tighten onboarding flows, and relaunch around a clear daily job.",
      proofTags: ["StudyDeck 2.0", "AgriGyan MVP", "Vitalize Scoping"],
      accent: "emerald",
    },
    {
      id: "lifecycle-experimentation",
      eyebrow: "02 · Growth & Analytics",
      title: "Cohorts, retention & A/B testing",
      description:
        "Once users activate, growth shifts to repeat habits. I pull raw transaction or event logs into SQL and Python, segment RFM cohorts, model churn risk, and size clean A/B or CUPED tests.",
      proofTags: ["SU App (₹12 Cr+)", "42.4M Events", "CUPED Sizing"],
      accent: "slate",
    },
    {
      id: "partnerships-rollouts",
      eyebrow: "03 · Field Rollouts",
      title: "Stakeholder rollout & ownership",
      description:
        "Tools fail when engineering stops before real users adopt them. I sit with hospital teams at Vitalize, state QA leads across 16,000+ schools, and 45 students on alumni sponsorships until execution sticks.",
      proofTags: ["KITE (16,000+ Schools)", "Dept. of Legacy (45)", "Vitalize FDE"],
      accent: "amber",
    },
  ],
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/bhavya-gupta-5122861ba",
      href: "https://www.linkedin.com/in/bhavya-gupta-5122861ba/",
      description:
        "Full timeline, campus leadership work, and recent product & GTM projects.",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@bhavya_g27",
      href: "https://www.instagram.com/bhavya_g27/",
      description:
        "Campus life at BITS Pilani, badminton, and snapshots away from the screen.",
    },
    {
      id: "github",
      label: "GitHub",
      handle: "@okBhavya",
      href: "https://github.com/okBhavya",
      description:
        "Code behind the 42.4M-event DuckDB analytics repo, RAG pipelines, and experiments.",
    },
    {
      id: "email",
      label: "Email",
      handle: "f20230494@pilani.bits-pilani.ac.in",
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=f20230494@pilani.bits-pilani.ac.in",
      description:
        "Best way to reach me about Product, GTM, Growth, or FDE roles.",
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
