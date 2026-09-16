export type Experience = {
  period: string;
  title: string;
  organization: string;
  detail: string;
  /** Optional expanded context. Omit where no verified detail exists yet. */
  contribution?: string;
  areas: string[];
  responsibilities?: string[];
  /** Overrides the default <summary> wording when neither default fits. */
  detailsLabel?: string;
};

export const experience: Experience[] = [
  {
    period: "September 2026–Present",
    title: "IT Intern",
    organization: "Fulton County Government",
    detail:
      "IT Center of Excellence intern working with a sponsor on the business analysis side.",
    areas: ["Monday.com", "Business analysis", "Departmental workflows"],
    responsibilities: [
      "Use Monday.com to track assigned tasks and communicate progress through internship status updates.",
      "Participate in sponsor-led onboarding to learn departmental workflows and business analysis processes.",
    ],
    detailsLabel: "View focus areas",
  },
  {
    period: "January 2025–Present",
    title: "Web Development & Digital Operations",
    organization: "Family Barber Shop",
    detail:
      "Built and maintain customer-facing digital experiences for a real local business, including its website, booking access, customer information, and practical digital operations.",
    contribution:
      "Applied web development and product thinking in an active business context while building toward full-stack software engineering.",
    areas: ["Next.js", "React", "Responsive design", "Digital operations"],
    responsibilities: [
      "Built and maintain the business website",
      "Organized customer-facing service, product, and location information",
      "Connected booking, calling, and directions actions",
      "Maintain reviews, gallery content, and website updates",
    ],
  },
  {
    period: "Education",
    title: "Computer Science",
    organization: "Gwinnett Technical College",
    detail: "Building foundations in programming, databases, software systems, and applied problem-solving.",
    contribution:
      "Building a foundation in software development, databases, programming, and applied problem-solving.",
    areas: ["Programming", "SQL", "Database design", "Software systems", "Problem solving"],
  },
];
