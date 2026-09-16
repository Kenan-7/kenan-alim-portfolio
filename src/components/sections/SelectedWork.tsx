"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { projects, type Project } from "@/data/projects";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { Reveal } from "@/components/motion/Reveal";

const HERO_SLUGS = ["family-barber-shop", "applypilot"];

function FeaturedProject({
  project,
  isCaseStudyOpen,
  onToggleCaseStudy,
}: {
  project: Project;
  isCaseStudyOpen: boolean;
  onToggleCaseStudy: () => void;
}) {
  const caseStudyId = `${project.slug}-case-study`;
  const ownershipTitle = project.ownershipTitle ?? "What I owned";
  const valueTitle = project.realWorldValueTitle ?? "Real-world value";

  return (
    <>
      <div id={project.slug} className="featured-project-anchor">
        <Reveal className="featured-project">
          <ProjectVisual project={project} featured />
          <div className="project-copy">
            <div className="project-meta"><span>{project.number}</span><span>{project.status}</span></div>
            <p className="eyebrow">{project.eyebrow ?? `${project.subtitle}${project.location ? ` · ${project.location}` : ""}`}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <dl className="project-facts">
              <div><dt>Role</dt><dd>{project.role}</dd></div>
              <div><dt>Problem</dt><dd>{project.problem}</dd></div>
              <div><dt>What was built</dt><dd>{project.solution}</dd></div>
            </dl>
            {project.engineeringNote && (
              <div className="engineering-note">
                <b>Engineering note</b>
                {project.engineeringNote}
              </div>
            )}
            {project.ownership && project.realWorldValue && (
              <div className="project-evidence-grid">
                <div>
                  <h4>{ownershipTitle}</h4>
                  <ul>{project.ownership.slice(0, 3).map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
                <div>
                  <h4>{valueTitle}</h4>
                  <ul>{project.realWorldValue.slice(0, 3).map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              </div>
            )}
            <div className="tag-list">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
            <div className="project-actions">
              {project.href && (
                <a className="button project-live-button" href={project.href} target="_blank" rel="noopener noreferrer">
                  {project.primaryCtaLabel ?? "Visit live site"} <ArrowUpRight />
                </a>
              )}
              {project.github && (
                <a className="button project-details-button" href={project.github} target="_blank" rel="noopener noreferrer">
                  {project.secondaryCtaLabel ?? "View GitHub"} <ArrowUpRight />
                </a>
              )}
              <button
                className="button project-details-button"
                type="button"
                aria-expanded={isCaseStudyOpen}
                aria-controls={caseStudyId}
                onClick={onToggleCaseStudy}
              >
                {isCaseStudyOpen ? "Close case study" : "View case study"}
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <AnimatePresence initial={false}>
        {isCaseStudyOpen && (
          <motion.section
            id={caseStudyId}
            className="case-study-panel"
            aria-labelledby={`${caseStudyId}-title`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <div className="case-study-inner">
              <div>
                <span className="section-index">{project.caseStudyEyebrow ?? "CASE STUDY / REAL BUSINESS"}</span>
                <h3 id={`${caseStudyId}-title`}>{project.caseStudyHeadline ?? "A clearer digital front door for a local business."}</h3>
              </div>
              <div className="case-study-content">
                <p>{project.solution}</p>
                {project.ownership && (
                  <>
                    <h4>{ownershipTitle}</h4>
                    <ul>{project.ownership.map((item) => <li key={item}>{item}</li>)}</ul>
                  </>
                )}
                {project.realWorldValue && (
                  <>
                    <h4>{valueTitle}</h4>
                    <ul>{project.realWorldValue.map((item) => <li key={item}>{item}</li>)}</ul>
                  </>
                )}
                <h4>Implemented features</h4>
                <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                {project.fullTechnologies && (
                  <>
                    <h4>Full technology stack</h4>
                    <div className="tag-list">{project.fullTechnologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
                  </>
                )}
                <button type="button" className="text-button" onClick={onToggleCaseStudy}>Close case study</button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

export function SelectedWork() {
  const heroProjects = projects.filter((project) => HERO_SLUGS.includes(project.slug));
  const cardProjects = projects.filter((project) => !HERO_SLUGS.includes(project.slug));
  const [openCaseStudySlug, setOpenCaseStudySlug] = useState<string | null>(null);

  return (
    <section className="section work-section" id="work">
      <div className="section-heading">
        <span className="section-index">01 / SELECTED WORK</span>
        <h2>Useful work.<br /><em>Made tangible.</em></h2>
      </div>

      <div className="featured-project-stack">
        {heroProjects.map((project) => (
          <FeaturedProject
            key={project.slug}
            project={project}
            isCaseStudyOpen={openCaseStudySlug === project.slug}
            onToggleCaseStudy={() =>
              setOpenCaseStudySlug((current) => (current === project.slug ? null : project.slug))
            }
          />
        ))}
      </div>

      <div className="project-grid">
        {cardProjects.map((project, index) => (
          <Reveal className="project-card" delay={index * 0.08} key={project.slug}>
            <ProjectVisual project={project} />
            <div className="project-card-copy">
              <div className="project-meta"><span>{project.number}</span><span>{project.status}</span></div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <dl className="card-facts">
                <div><dt>Problem</dt><dd>{project.problem}</dd></div>
                <div><dt>Solution</dt><dd>{project.solution}</dd></div>
                <div><dt>Role</dt><dd>{project.role}</dd></div>
              </dl>
              <div className="project-implementation">
                <h4>What was implemented</h4>
                <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              </div>
              <div className="tag-list">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
              {project.href || project.github || project.demo ? (
                <div className="project-actions">
                  {project.href && <a className="button project-live-button" href={project.href} target="_blank" rel="noopener noreferrer">View live project <ArrowUpRight /></a>}
                  {project.demo && <a className="button project-details-button" href={project.demo} target="_blank" rel="noopener noreferrer">View demo <ArrowUpRight /></a>}
                  {project.github && <a className="button project-details-button" href={project.github} target="_blank" rel="noopener noreferrer">View GitHub <ArrowUpRight /></a>}
                </div>
              ) : project.sourceNote ? (
                <p className="project-source-note">{project.sourceNote}</p>
              ) : null}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
