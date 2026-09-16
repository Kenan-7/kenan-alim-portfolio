import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { KaMark } from "@/components/brand/KaMark";
import { contactData } from "@/data/contact";
import { resumeData } from "@/data/resume";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `Resume | ${siteConfig.name}`,
  description: resumeData.summary,
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: `Resume | ${siteConfig.name}`,
    description: resumeData.summary,
    url: "/resume",
  },
};

export default function ResumePage() {
  return (
    <div className="resume-page">
      <header className="resume-bar">
        <Link href="/" className="resume-brand" aria-label={`${siteConfig.name} home`}>
          <KaMark />
          <span>KENAN ALIM</span>
        </Link>
        <Link href="/" className="resume-back">
          <ArrowLeft aria-hidden="true" />
          Back to portfolio
        </Link>
      </header>

      <main id="main-content" className="resume-main">
        <article className="resume-doc">
          <header className="resume-header">
            <p className="section-index">Resume</p>
            <h1>{resumeData.name}</h1>
            <ul className="resume-contact">
              <li>{resumeData.location}</li>
              <li>
                <a href={resumeData.phoneHref}>{resumeData.phone}</a>
              </li>
              <li>
                <a href={`mailto:${resumeData.email}`}>{resumeData.email}</a>
              </li>
              {contactData.linkedin && (
                <li>
                  <a href={contactData.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
              )}
              {contactData.github && (
                <li>
                  <a href={contactData.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </li>
              )}
            </ul>
          </header>

          <section className="resume-section" aria-labelledby="resume-summary-title">
            <h2 id="resume-summary-title">Summary</h2>
            <p>{resumeData.summary}</p>
          </section>

          <section className="resume-section" aria-labelledby="resume-experience-title">
            <h2 id="resume-experience-title">Experience</h2>
            {resumeData.experience.map((role) => (
              <section className="resume-entry" key={`${role.organization}-${role.title}`}>
                <h3>{role.title}</h3>
                <p className="resume-entry-meta">
                  <span>{role.organization}</span>
                  <span>{role.location}</span>
                  <span>{role.dates}</span>
                </p>
                <ul>
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </section>
            ))}
          </section>

          <section className="resume-section" aria-labelledby="resume-education-title">
            <h2 id="resume-education-title">Education</h2>
            <section className="resume-entry">
              <h3>{resumeData.education.credential}</h3>
              <p className="resume-entry-meta">
                <span>{resumeData.education.school}</span>
                <span>{resumeData.education.schoolLocation}</span>
                <span>{resumeData.education.started} · {resumeData.education.expected}</span>
              </p>
              <p>Relevant coursework: {resumeData.education.coursework}</p>
              <p>GPA {resumeData.education.gpa}</p>
              <p>{resumeData.education.plannedTransfer}</p>
            </section>
          </section>

          <section className="resume-section" aria-labelledby="resume-skills-title">
            <h2 id="resume-skills-title">Skills</h2>
            <dl className="resume-skills">
              {resumeData.skills.map((group) => (
                <div className="resume-skill" key={group.label}>
                  <dt>{group.label}</dt>
                  <dd>{group.items}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="resume-section" aria-labelledby="resume-projects-title">
            <h2 id="resume-projects-title">Projects</h2>
            {resumeData.projects.map((project) => (
              <section className="resume-entry" key={project.name}>
                <h3>{project.name}</h3>
                <ul>
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </section>
            ))}
          </section>

          <section className="resume-section" aria-labelledby="resume-certifications-title">
            <h2 id="resume-certifications-title">Certifications</h2>
            <ul className="resume-certs">
              {resumeData.certifications.map((certification) => (
                <li key={certification}>{certification}</li>
              ))}
            </ul>
          </section>
        </article>
      </main>
    </div>
  );
}
