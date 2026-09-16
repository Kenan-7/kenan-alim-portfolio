export type Project = {
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  location?: string;
  status: "Real Business Product" | "Flagship Software Project" | "School Project";
  eyebrow?: string;
  description: string;
  problem: string;
  solution: string;
  role: string;
  technologies: string[];
  fullTechnologies?: string[];
  href?: string;
  github?: string;
  demo?: string;
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
  /**
   * Shown in place of the action row when a project has no public link, so the
   * absence reads as a deliberate statement rather than a missing button.
   */
  sourceNote?: string;
  features: string[];
  ownership?: string[];
  ownershipTitle?: string;
  realWorldValue?: string[];
  realWorldValueTitle?: string;
  engineeringNote?: string;
  caseStudyEyebrow?: string;
  caseStudyHeadline?: string;
  visual: "barber" | "applypilot" | "parking" | "database";
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "family-barber-shop",
    title: "Family Barber Shop",
    subtitle: "Real Business Product",
    location: "Roswell, Georgia",
    status: "Real Business Product",
    description:
      "A customer-focused website and digital presence for a real local business in Roswell, Georgia.",
    problem:
      "Customers needed one clear place to discover services, products, reviews, hours, location details, and ways to book or contact the shop.",
    solution:
      "A responsive business website that organizes the full customer journey from service discovery to appointment, directions, and phone actions.",
    role: "Web Development & Digital Operations",
    technologies: ["Next.js", "React", "Responsive Design", "Vercel"],
    href: "https://familybarbershopusa.com",
    features: [
      "Service and product discovery",
      "Square appointment booking",
      "Directions and phone actions",
      "Gallery and reviews",
      "Business hours and location",
    ],
    ownership: [
      "Developed the responsive customer-facing website",
      "Organized services, products, reviews, gallery, hours, and location content",
      "Connected appointment booking, phone, and directions actions",
      "Supports website content and practical digital operations",
    ],
    realWorldValue: [
      "Centralizes important customer information",
      "Makes booking, calling, and directions directly accessible",
      "Provides a professional, mobile-friendly digital presence",
      "Supports ongoing content and service updates",
    ],
    visual: "barber",
  },
  {
    number: "02",
    slug: "applypilot",
    title: "ApplyPilot",
    subtitle: "AI-Powered Career Intelligence Platform",
    status: "Flagship Software Project",
    eyebrow: "Flagship software project · AI / full-stack",
    description:
      "An AI-powered career intelligence platform that helps job seekers analyze opportunities, compare their resume against job requirements, track applications, and prepare for interviews through structured career insights.",
    problem:
      "Job seekers often move between resumes, job descriptions, application trackers, and interview preparation tools without a clear understanding of how their experience actually aligns with each opportunity.",
    solution:
      "A full-stack career intelligence platform that turns resume and job data into structured match analysis, application tracking, career-readiness insights, and targeted interview preparation.",
    role: "Full-Stack Development · AI Integration · Product Engineering",
    technologies: ["Next.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Anthropic Claude"],
    fullTechnologies: ["Next.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Anthropic Claude", "Docker", "GitHub Actions"],
    href: "https://applypilot-demo-omega.vercel.app/dashboard",
    github: "https://github.com/Kenan-7/applypilot",
    primaryCtaLabel: "Launch live demo",
    secondaryCtaLabel: "View source code",
    features: [
      "Resume vs. job description fit analysis",
      "Deterministic match scoring across skills, experience, education, and keywords",
      "AI-generated explanations and recommendations",
      "Application pipeline tracking",
      "Career readiness insights",
      "Targeted interview preparation",
    ],
    ownership: [
      "Designed the full-stack application architecture",
      "Built Next.js / TypeScript frontend workflows",
      "Built FastAPI / Python backend services",
      "Designed PostgreSQL persistence and data models",
      "Integrated structured AI analysis",
      "Added authentication, testing, CI/CD, and Docker workflows",
    ],
    ownershipTitle: "Engineering ownership",
    realWorldValue: [
      "Resume and job requirement analysis",
      "Deterministic resume-to-job fit scoring",
      "Required and missing skill identification",
      "Application pipeline tracking",
      "Career readiness insights",
      "Targeted interview preparation",
    ],
    realWorldValueTitle: "Product intelligence",
    engineeringNote:
      "The match score is deterministic; AI explains the evidence. Fit is computed from required skills, preferred skills, experience, education, and keyword evidence — never invented by the model. AI is used for structured extraction, explanations, recommendations, and interview preparation.",
    caseStudyEyebrow: "CASE STUDY / AI FULL-STACK PRODUCT",
    caseStudyHeadline: "A resume-to-job match score you can actually trust.",
    visual: "applypilot",
  },
  {
    number: "03",
    slug: "smart-parking",
    title: "Smart Parking",
    subtitle: "Parking-system project",
    status: "School Project",
    description:
      "A school project exploring how software can organize parking information and turn a physical workflow into a clearer digital system.",
    problem: "Parking availability is difficult to understand without a clear view of space status.",
    solution: "A system concept that organizes parking information into a readable digital overview.",
    role: "System Modeling & Interface Concept",
    technologies: ["Software design", "Data", "Problem solving"],
    features: ["Modeled parking-space states", "Organized an availability overview", "Created a system-oriented interface concept"],
    sourceNote: "Coursework — source not public",
    visual: "parking",
  },
  {
    number: "04",
    slug: "city-jail-database",
    title: "City Jail Database",
    subtitle: "Relational database project",
    status: "School Project",
    description:
      "A SQL coursework project focused on modeling structured records, relationships, and useful queries in a relational database.",
    problem: "Related justice records require a structured model that preserves useful relationships.",
    solution: "A relational database design and SQL query workflow for organizing connected records.",
    role: "Database Design & SQL Coursework",
    technologies: ["SQL", "Relational data", "Database design"],
    features: ["Designed a relational schema", "Modeled connected records", "Worked with structured SQL queries"],
    sourceNote: "Coursework — source not public",
    visual: "database",
  },
];
