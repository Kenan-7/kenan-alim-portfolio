export type SkillKey =
  | "javascript" | "typescript" | "react" | "nextjs" | "node"
  | "python" | "java" | "database" | "mongodb" | "git"
  | "github" | "html" | "css";

export type EvidenceLevel = "USED IN PROJECTS" | "COURSEWORK" | "CURRENTLY LEARNING";

export type Skill = {
  key: SkillKey;
  name: string;
  color: string;
  evidence: EvidenceLevel;
  evidenceDetail: string;
};

export const skills: Skill[] = [
  { key: "javascript", name: "JavaScript", color: "#f7df1e", evidence: "USED IN PROJECTS", evidenceDetail: "Portfolio interactions" },
  { key: "typescript", name: "TypeScript", color: "#3178c6", evidence: "USED IN PROJECTS", evidenceDetail: "This portfolio" },
  { key: "react", name: "React", color: "#61dafb", evidence: "USED IN PROJECTS", evidenceDetail: "Family Barber Shop and this portfolio" },
  { key: "nextjs", name: "Next.js", color: "#ffffff", evidence: "USED IN PROJECTS", evidenceDetail: "Family Barber Shop and this portfolio" },
  { key: "node", name: "Node.js", color: "#5fa04e", evidence: "CURRENTLY LEARNING", evidenceDetail: "Backend development direction" },
  { key: "python", name: "Python", color: "#ffd343", evidence: "USED IN PROJECTS", evidenceDetail: "ApplyPilot backend" },
  { key: "java", name: "Java", color: "#f89820", evidence: "COURSEWORK", evidenceDetail: "Programming coursework" },
  { key: "database", name: "SQL", color: "#70a4d7", evidence: "USED IN PROJECTS", evidenceDetail: "City Jail Database" },
  { key: "mongodb", name: "MongoDB", color: "#47a248", evidence: "CURRENTLY LEARNING", evidenceDetail: "Data systems direction" },
  { key: "git", name: "Git", color: "#f05032", evidence: "USED IN PROJECTS", evidenceDetail: "ApplyPilot and this portfolio" },
  { key: "github", name: "GitHub", color: "#ffffff", evidence: "USED IN PROJECTS", evidenceDetail: "ApplyPilot repository and this portfolio" },
  { key: "html", name: "HTML5", color: "#e34f26", evidence: "USED IN PROJECTS", evidenceDetail: "Portfolio interfaces" },
  { key: "css", name: "CSS3", color: "#1572b6", evidence: "USED IN PROJECTS", evidenceDetail: "Responsive portfolio interfaces" },
];

export const supplementalToolEvidence: Record<string, { evidence: EvidenceLevel; detail: string }> = {
  "REST APIs": { evidence: "CURRENTLY LEARNING", detail: "Integration direction" },
  "Responsive design": { evidence: "USED IN PROJECTS", detail: "Family Barber Shop and this portfolio" },
  Deployment: { evidence: "USED IN PROJECTS", detail: "Family Barber Shop on Vercel" },
  "AI/ML systems": { evidence: "CURRENTLY LEARNING", detail: "Applied AI direction" },
  Automation: { evidence: "CURRENTLY LEARNING", detail: "Software and AI direction" },
  "Product thinking": { evidence: "USED IN PROJECTS", detail: "Family Barber Shop" },
};

export const capabilityGroups = [
  { title: "Frontend", description: "Interfaces that feel clear, responsive, and intentional.", tools: ["JavaScript", "TypeScript", "React", "Next.js", "HTML", "CSS"] },
  { title: "Backend & Data", description: "Practical services and data flows built around real needs.", tools: ["Node.js", "REST APIs", "SQL", "MongoDB"] },
  { title: "Programming", description: "Core problem-solving across application and coursework contexts.", tools: ["Java", "Python"] },
  { title: "Workflow", description: "Iterative delivery from source control to responsive deployment.", tools: ["Git", "GitHub", "Responsive design", "Deployment"] },
  { title: "Direction", description: "The systems and product questions I’m actively exploring next.", tools: ["AI/ML systems", "Automation", "Product thinking"] },
] as const;
