export type Profile = {
  name: string;
  location: string;
  eyebrow: string;
  headline: [string, string];
  intro: string;
  about: string;
  availability: string;
};

export const profile: Profile = {
  name: "Kenan Alim",
  location: "Atlanta area / Roswell, Georgia",
  eyebrow: "COMPUTER SCIENCE STUDENT · IT INTERN · ATLANTA",
  headline: ["I build useful", "digital systems."],
  intro:
    "I build responsive web applications and practical digital tools. Currently an IT intern at Fulton County Government, I’m developing my skills in full-stack development, business analysis, and applied AI.",
  about:
    "I’m a Computer Science student and IT intern at Fulton County Government, based in the Atlanta area. I learn through practical software projects, including a customer-facing website for a real local business and coursework focused on programming and relational data. I’m building toward full-stack software engineering while continuing to learn about applied AI.",
  availability: "IT intern at Fulton County",
};

export const navigation = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Build", href: "#build" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;
