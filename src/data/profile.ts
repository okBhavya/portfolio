import { VERIFIED_METRICS } from "./siteContent";

export interface SocialLink {
  id: "email" | "linkedin" | "github" | "instagram";
  label: string;
  handle: string;
  href: string;
}

export interface ProofItem {
  id: string;
  value: string;
  label: string;
}

export interface ProfileConfig {
  name: string;
  firstName: string;
  roleTitle: string;
  heroHeadline: string;
  heroSubheadline: string;
  availabilityLine: string;
  positioningStatement: string;
  email: string;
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
  proofRow: ProofItem[];
  socials: SocialLink[];
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://www.bhavya.me";

export const SITE_TITLE =
  "Bhavya Gupta — Product, APM, Growth, GTM & Founder's Office Intern";

export const SITE_DESCRIPTION =
  "Final-year BITS Pilani CS student looking for Product, APM, Growth, GTM, and Founder's Office internships. Product Lead for SU App (5,000+ students, ₹12 Cr+ yearly transactions).";

export const profileConfig: ProfileConfig = {
  name: "Bhavya Gupta",
  firstName: "Bhavya",
  roleTitle: "Product, APM, Growth, GTM & Founder's Office Intern | BITS Pilani CS '27",
  heroHeadline: "I find where users get stuck, then ship the fix.",
  heroSubheadline: `Final-year Computer Science student at BITS Pilani. I was Product Lead for SU App, our campus payments app with ${VERIFIED_METRICS.suApp.students} students and ${VERIFIED_METRICS.suApp.annualTransactions} in yearly transactions.`,
  availabilityLine:
    "Looking for Product, APM, Growth, GTM and Founder's Office internships.",
  positioningStatement:
    "Final-year Computer Science student at BITS Pilani applying for Product, APM, Growth, GTM, and Founder's Office internships.",
  email: "f20230494@pilani.bits-pilani.ac.in",
  resumeUrl: "/Bhavya_GTMResume.pdf",
  education: {
    institution: "Birla Institute of Technology and Science (BITS), Pilani",
    shortName: "BITS Pilani",
    degree: "B.E. in Computer Science",
    period: "Aug 2023 – Jul 2027",
    location: "Pilani, India",
    coursework: "Human-Computer Interaction, DBMS, Sustainability Ventures",
  },
  community: {
    organization: "National Service Scheme (NSS School)",
    role: "Executive Committee Member",
    period: "Sept 2023 – Jul 2025",
    impact: `Taught Class 12 Mathematics to underprivileged students; ${VERIFIED_METRICS.nss.studentsAbove75} scored 75%+ in board exams.`,
  },
  proofRow: [
    {
      id: "su-repeat-lift",
      value: VERIFIED_METRICS.suApp.repeatTxnLift,
      label: "weekly repeat transactions, SU App A/B test",
    },
    {
      id: "su-volume",
      value: VERIFIED_METRICS.suApp.annualTransactions,
      label: "yearly transactions on the app I was Product Lead for",
    },
    {
      id: "legacy-raised",
      value: VERIFIED_METRICS.legacy.sponsorshipsRaised,
      label: `raised in alumni sponsorships, leading a team of ${VERIFIED_METRICS.legacy.teamSize}`,
    },
  ],
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/bhavya-gupta-5122861ba",
      href: "https://www.linkedin.com/in/bhavya-gupta-5122861ba/",
    },
    {
      id: "github",
      label: "GitHub",
      handle: "@okBhavya",
      href: "https://github.com/okBhavya",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@bhavya_g27",
      href: "https://www.instagram.com/bhavya_g27/",
    },
    {
      id: "email",
      label: "Email",
      handle: "f20230494@pilani.bits-pilani.ac.in",
      href: "mailto:f20230494@pilani.bits-pilani.ac.in",
    },
  ],
};

export function buildMailtoHref(
  email: string = profileConfig.email,
  subject = ""
): string {
  if (!subject.trim()) return `mailto:${email}`;
  const params = new URLSearchParams({ subject: subject.trim().slice(0, 120) });
  return `mailto:${email}?${params.toString()}`;
}
