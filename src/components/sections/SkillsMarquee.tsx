import { skills } from "@/data/skills";
import { TechIcon } from "@/components/ui/TechIcon";

export function SkillsMarquee({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`skills-marquee ${compact ? "compact" : ""}`} aria-label="Technologies used in projects, coursework, or currently being learned" tabIndex={0}>
      <div className="skills-track">
        {[0, 1].map((copy) => (
          <div className="skills-set" aria-hidden={copy === 1} key={copy}>
            {skills.map((skill) => <TechIcon skill={skill} key={`${copy}-${skill.key}`} />)}
          </div>
        ))}
      </div>
    </div>
  );
}
