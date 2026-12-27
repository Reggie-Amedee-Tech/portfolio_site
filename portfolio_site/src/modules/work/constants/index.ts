export const CHIP_CLASS =
  "h-auto rounded-[3px] px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest";

export const HERO_TAGS = ["TypeScript", "Python", "NLP", "YAML"] as const;

export const IMPACT_METRICS = [
  {
    metric: "$100K",
    desc: "new revenue from a multi-provider SIP layer",
    source: "Goodcall — Twilio decouple → 5+ enterprise sign-ups",
  },
  {
    metric: "−58%",
    desc: "monthly AWS run rate after a move to serverless",
    source: "WeBuild — always-on containers → Lambda, S3 + CloudFront",
  },
  {
    metric: "+40%",
    desc: "engagement after a UX rebuild in Next.js",
    source: "Goodcall — Figma wireframes → TypeScript UI",
  },
  {
    metric: "+34%",
    desc: "sign-up rate on a redesigned front end",
    source: "HiTide Capital — campaign site rebuilt to Figma specs",
  },
] as const;

export const TECH_TAGS = [
  "TypeScript",
  "Python",
  "Next.js",
  "NestJS",
  "FastAPI",
  "PostgreSQL",
  "Prisma",
  "Redis",
  "AWS",
  "Terraform",
  "Docker",
  "Cypress",
];

export type ProjectCategory = "backend" | "frontend" | "cloud";

export type Project = {
  tag: string;
  year: string;
  title: string;
  desc: string;
  file: string;
  recordId: string;
  filters: readonly ProjectCategory[];
  image: string;
  imageAlt: string;
};

export const PROJECTS: readonly Project[] = [
  {
    tag: "SERVERLESS",
    year: "2026",
    title: "Same app, 58% smaller bill",
    desc: "Moved WeBuild's property platform from always-on containers to Lambda, and its marketing site off a CMS and database to static pages.",
    file: "001",
    recordId: "webuild",
    filters: ["backend", "cloud"],
    image: "/webuild-solutions.png",
    imageAlt: "WeBuild Solutions property management dashboard",
  },
  {
    tag: "AI",
    year: "2026",
    title: "AI practice, instructor-approved",
    desc: "Knowledge Box drafts practice material from The Knowledge House's curriculum. Nothing reaches a fellow until an instructor signs off.",
    file: "002",
    recordId: "718-digital-labs",
    filters: ["backend", "frontend"],
    image: "/knowledge-box.png",
    imageAlt:
      "Knowledge Box review screen with generated SQL practice problems awaiting instructor approval",
  },
  {
    tag: "DATA",
    year: "2026",
    title: "Student progress, straight from SQL",
    desc: "Dashboards that turn Canvas grades and attendance into KPIs, distributions, and fellow profiles at The Knowledge House.",
    file: "003",
    recordId: "718-digital-labs",
    filters: ["backend", "frontend"],
    image: "/fellow-progress.png",
    imageAlt:
      "Fellow Progress dashboard with GPA, attendance, and compliance charts, showing sample data",
  },
  {
    tag: "SAAS",
    year: "2026",
    title: "One workspace per brand",
    desc: "I founded PortalMe to give event businesses a themed public site, newsletters, and social posts in one place. Built solo, database to deploy.",
    file: "004",
    recordId: "portalme",
    filters: ["backend", "frontend", "cloud"],
    image: "/portalme.png",
    imageAlt: "PortalMe homepage",
  },
  {
    tag: "VOICE",
    year: "2025",
    title: "Provider-agnostic voice",
    desc: "Decoupled Goodcall from Twilio onto a multi-provider SIP layer — $100K in new revenue.",
    file: "005",
    recordId: "goodcall",
    filters: ["backend"],
    image: "/goodcall-technology.png",
    imageAlt: "Good Call Technologies homepage",
  },
  {
    tag: "GROWTH",
    year: "2024",
    title: "Campaign front end, rebuilt",
    desc: "Next.js rebuild to Figma specs at HiTide Capital — 34% surge in sign-ups.",
    file: "006",
    recordId: "hitide",
    filters: ["frontend"],
    image: "/hitide.png",
    imageAlt: "HiTide Capital campaign homepage",
  },
];

export const FILTERS = [
  { label: "All", value: "all" },
  { label: "Database", value: "backend" },
  { label: "Frontend", value: "frontend" },
  { label: "Cloud", value: "cloud" },
] as const satisfies readonly {
  label: string;
  value: "all" | ProjectCategory;
}[];

export type ProjectFilter = (typeof FILTERS)[number]["value"];
