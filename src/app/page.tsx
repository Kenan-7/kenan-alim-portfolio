import { ArrowDownRight, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { Navbar } from "@/components/layout/Navbar";
import { FirstVisitLoader } from "@/components/motion/FirstVisitLoader";
import { InteractiveSystemMap } from "@/components/motion/InteractiveSystemMap";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { Reveal } from "@/components/motion/Reveal";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { BuildSystem } from "@/components/sections/BuildSystem";
import { ProfileCard } from "@/components/sections/ProfileCard";
import { CapabilitySystem } from "@/components/sections/CapabilitySystem";
import { ContactSection } from "@/components/sections/ContactSection";
import { contactData } from "@/data/contact";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kenan Alim",
  email: contactData.email,
  sameAs: [contactData.linkedin, contactData.github, contactData.leetcode],
  address: { "@type": "PostalAddress", addressLocality: "Roswell", addressRegion: "GA" },
  jobTitle: "IT Intern",
  worksFor: { "@type": "GovernmentOrganization", name: "Fulton County Government" },
  affiliation: { "@type": "CollegeOrUniversity", name: "Gwinnett Technical College" },
  knowsAbout: ["Software Engineering", "Front-end Development", "Full-stack Development", "Business Analysis", "Databases", "Applied AI (learning)"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FirstVisitLoader />
      <Navbar />
      <main id="main-content">
        <section className="hero" id="top">
          <div className="hero-grid" aria-hidden="true">
            <span className="pulse p1" /><span className="pulse p2" /><span className="pulse p3" />
            <span className="node n-code">CODE</span><span className="node n-data">DATA</span>
            <span className="node n-ai">AI</span><span className="node n-product">PRODUCT</span>
          </div>
          <div className="hero-copy">
            <div className="status-pill"><i />{profile.availability}</div>
            <p className="hero-eyebrow">{profile.eyebrow}</p>
            <h1><span>{profile.headline[0]}</span><em>{profile.headline[1]}</em></h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <MagneticLink href="#work" className="button button-primary">Explore my work <ArrowDownRight /></MagneticLink>
              <MagneticLink href="#about" className="button button-outline"><i />Meet Kenan</MagneticLink>
            </div>
          </div>
          <div className="hero-object">
            <InteractiveSystemMap />
          </div>
          <div className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDownRight /></div>
        </section>

        <SkillsMarquee />
        <SelectedWork />

        <section className="section about-section" id="about">
          <div className="about-layout">
            <Reveal className="profile-column">
              <ProfileCard />
              <SkillsMarquee compact />
            </Reveal>
            <Reveal className="about-copy" delay={0.08}>
              <span className="section-index">02 / ABOUT KENAN</span>
              <h2>Curious by nature.<br /><em>Practical by choice.</em></h2>
              <p>{profile.about}</p>
              <div className="location-line"><MapPin /> {profile.location}</div>
            </Reveal>
          </div>
        </section>

        <section className="section toolkit-section" id="skills">
          <div className="section-heading split">
            <div><span className="section-index">03 / TOOLKIT</span><h2>Capabilities,<br /><em>not percentages.</em></h2></div>
            <p>Project tools, coursework, and technologies currently being learned—organized by evidence rather than rated by percentage.</p>
          </div>
          <CapabilitySystem />
        </section>

        <BuildSystem />

        <section className="section experience-section" id="experience" aria-labelledby="experience-title">
          <div className="section-heading split">
            <div><span className="section-index">05 / EXPERIENCE + EDUCATION</span><h2 id="experience-title">Learning through<br /><em>real contexts.</em></h2></div>
            <p>Education and hands-on experience shaping the way I approach software.</p>
          </div>
          <div className="timeline">
            {experience.map((item, index) => (
              <Reveal className="timeline-row" key={item.title}>
                <span className="timeline-number">0{index + 1}</span>
                <div><span className="timeline-period">{item.period}</span><h3>{item.title}</h3><b>{item.organization}</b></div>
                <div className="timeline-detail">
                  <p>{item.detail}</p>
                  <details>
                    <summary>{item.detailsLabel ?? (item.responsibilities ? "View responsibilities" : "View education context")}</summary>
                    {item.contribution && <p>{item.contribution}</p>}
                    {item.responsibilities && (
                      <ul className="experience-responsibilities">
                        {item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
                      </ul>
                    )}
                    <div className="experience-areas">{item.areas.map((area) => <span key={area}>{area}</span>)}</div>
                  </details>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <ContactSection />
      </main>
    </>
  );
}
