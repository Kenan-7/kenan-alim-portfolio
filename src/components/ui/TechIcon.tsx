import { Database } from "lucide-react";
import { FaJava } from "react-icons/fa6";
import {
  SiCss, SiGit, SiGithub, SiHtml5, SiJavascript, SiMongodb,
  SiNextdotjs, SiNodedotjs, SiPython, SiReact, SiTypescript,
} from "react-icons/si";
import type { IconType } from "react-icons";
import type { Skill } from "@/data/skills";

const icons: Partial<Record<Skill["key"], IconType>> = {
  javascript: SiJavascript,
  typescript: SiTypescript,
  react: SiReact,
  nextjs: SiNextdotjs,
  node: SiNodedotjs,
  python: SiPython,
  java: FaJava,
  mongodb: SiMongodb,
  git: SiGit,
  github: SiGithub,
  html: SiHtml5,
  css: SiCss,
};

export function TechIcon({ skill, showEvidence = false }: { skill: Skill; showEvidence?: boolean }) {
  const Icon = icons[skill.key];
  return (
    <span
      className="tech-item"
      title={`${skill.name} — ${skill.evidenceDetail}`}
      style={{ "--tech-color": skill.color } as React.CSSProperties}
    >
      {Icon ? <Icon aria-hidden="true" /> : <Database aria-hidden="true" />}
      <span className="tech-label">
        <span>{skill.name}</span>
        {showEvidence && <small>{skill.evidence}</small>}
      </span>
    </span>
  );
}
