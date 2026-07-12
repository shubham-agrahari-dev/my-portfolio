// ---------------------------------------------------------------------------
// Site content. Edit this file to update copy without touching components.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Shubham",
  tagline: "Building Digital Experiences That Feel Effortless.",
  email: "shubhamagrahari.dev@gmail.com",
  github: "https://github.com/shubham-agrahari-dev",
  linkedin: "https://www.linkedin.com/in/shubham-agrahari-dev/",
};

export const introLines = [
  "I build products.",
  "I solve problems.",
  "I care about details.",
  "I believe software should feel effortless.",
];

export type Project = {
  index: string;
  title: string;
  // Two short points shown on the compact card.
  teaserPoints: [string, string];
  description: string;
  // Bullet points shown in the detail view under "What's Inside".
  highlights: string[];
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  status?: string;
  // Set true for client/commercial work you don't want to open-source.
  private?: boolean;
};

// Replace the placeholders below with real project details and screenshots
// (drop images into /public/images/work/). Add `githubUrl` once you've
// pushed the code — it only renders in the detail view when present.
export const projects: Project[] = [
  {
    index: "01",
    title: "Fees Management System",
    teaserPoints: [
      "Digital admissions & fee collection",
      "Double-entry wallet ledger system",
    ],
    description:
      "A multi-tenant SaaS built for colleges affiliated with a parent university, replacing register-and-cash admissions with digital enrollment, fee collection, and TC/CC generation.",
    highlights: [
      "Double-entry wallet ledger — every transaction traceable from opening to closing balance",
      "Digital admissions & fee collection, replacing register-and-cash workflows",
      "Auto-generated receipts and TC/CC certificates",
      "Multi-tenant architecture — one system running many affiliated colleges",
    ],
    tags: ["Core PHP", "MySQL", "SaaS", "Ledger System"],
    image: "/images/work/project-fms.png",
  },
  {
    index: "02",
    title: "Institute & Franchise ERP",
    teaserPoints: [
      "Five-tier franchise ledger system",
      "Configurable admissions & leaderboard",
    ],
    description:
      "A larger SaaS for computer institutes running certification courses, with a configurable form builder and a franchise layer that lets an institute onboard sub-institutes under its own brand.",
    highlights: [
      "Five-tier ledger — owner, institute, franchise onboarding, franchise wallet, and student, each fully separated",
      "Configurable form builder — every institute decides its own admission fields",
      "Per-admission and per-certificate charges deduct automatically from a franchise's wallet",
      "Points-and-leaderboard system driving franchise engagement",
      "LMS, test series, and online exams are next on the roadmap",
    ],
    tags: ["Laravel", "MySQL", "Multi-tenant", "Franchise Ledger"],
    image: "/images/work/project-erp.png",
    status: "In active development",
    private: true,
  },
];

export type SkillCategory = {
  label: string;
  items: string[];
};

// Future-proof: update the tools listed here as the stack evolves.
export const skills: SkillCategory[] = [
  {
    label: "Backend",
    items: ["Core PHP", "Laravel", "REST APIs"],
  },
  {
    label: "Database",
    items: ["MySQL", "Ledger Design"],
  },
  {
    label: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
  },
  {
    label: "Tools",
    items: ["Git", "Postman", "phpMyAdmin"],
  },
];
