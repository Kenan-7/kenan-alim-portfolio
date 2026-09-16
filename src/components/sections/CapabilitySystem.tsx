"use client";

import { useState, type PointerEvent } from "react";
import { Asterisk } from "lucide-react";
import { capabilityGroups, skills, supplementalToolEvidence } from "@/data/skills";
import { TechIcon } from "@/components/ui/TechIcon";

export function CapabilitySystem() {
  const [active, setActive] = useState(0);

  function updateLight(event: PointerEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--light-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--light-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <div className="capability-grid">
      {capabilityGroups.map((group, index) => (
        <article
          className={`capability-card ${active === index ? "is-active" : ""}`}
          key={group.title}
          tabIndex={0}
          onMouseEnter={() => setActive(index)}
          onFocus={() => setActive(index)}
          onClick={() => setActive(index)}
          onPointerMove={updateLight}
        >
          <div className="capability-top"><span>0{index + 1}</span><Asterisk /></div>
          <div className={`capability-motif motif-${index + 1}`} aria-hidden="true"><i /><i /><i /></div>
          <h3>{group.title}</h3>
          <p>{group.description}</p>
          <div className="capability-tools">
            {group.tools.map((tool) => {
              const normalize = (value: string) => value.toLowerCase().replace(/\d/g, "");
              const skill = skills.find((item) => normalize(item.name) === normalize(tool));
              const supplemental = supplementalToolEvidence[tool];
              return skill ? (
                <TechIcon skill={skill} showEvidence key={tool} />
              ) : (
                <span className="plain-tool" title={supplemental?.detail} key={tool}>
                  <span>{tool}</span>
                  {supplemental && <small>{supplemental.evidence}</small>}
                </span>
              );
            })}
          </div>
        </article>
      ))}
    </div>
  );
}
