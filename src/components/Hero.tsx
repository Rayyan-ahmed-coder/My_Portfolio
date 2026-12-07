import React from "react";
import { ArrowRight, Download, FileUser, Infinity as InfinityIcon, MessageCircle } from "lucide-react";
import AvailabilityCard from "./AvailabilityCard";
import { RESUME_PDF_FILE } from "../core/config";
import projectsData from "../data/projects.json";
import technologiesData from "../data/technologies.json";
import type { StatProps } from "../core/types";

const STATS = [
  { value: String(projectsData.length).padStart(2, "0"), label: "Projects" },
  { value: String(technologiesData.length).padStart(2, "0"), label: "Technologies" },
  { value: InfinityIcon, label: "Curiosity" },
] as const;

export default function HeroSection(): React.JSX.Element {
  const resumeURL = `${import.meta.env.BASE_URL}${RESUME_PDF_FILE}`;

  return (
    <section className="hero section" id="home" aria-labelledby="hero-title">
      <div className="hero-background" aria-hidden="true">
        <div className="hero-grid"></div>
        <div className="hero-glow hero-glow-one"></div>
        <div className="hero-glow hero-glow-two"></div>
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <header>
            <p className="eyebrow">FRONTEND DEVELOPER</p>
            <h1 className="hero-title" id="hero-title">
              I build <span className="accent-text hero-accent-text">digital experiences</span> that feel effortless.
            </h1>
          </header>
          <p className="hero-description">
            I{`\u2019`}m Rayyan Ahmed. I turn ideas into responsive, accessible interfaces with React, TypeScript and
            thoughtful interaction design.
          </p>

          <nav className="hero-actions" aria-label="Introduction actions">
            <div className="hero-primary-actions">
              <a className="hero-button hero-button-primary" href="#work" title="View my work">
                <span>View my work</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a
                className="hero-button hero-button-secondary"
                href="#contact"
                title="Have anything in mind? Let's talk."
              >
                <span>Let{`\u2019`}s talk</span>
                <MessageCircle size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="hero-resume-group">
              <span className="hero-resume-label">Want to know more?</span>
              <div className="hero-resume-actions">
                <a
                  className="hero-button hero-button-resume"
                  href={resumeURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="View resume in a new tab"
                >
                  <FileUser size={17} aria-hidden="true" />
                  <span>View resume</span>
                </a>
                <a
                  className="hero-button hero-button-resume hero-button-download"
                  href={resumeURL}
                  download="Rayyan_Ahmed_CV.pdf"
                  title="Download resume PDF"
                >
                  <Download size={17} aria-hidden="true" />
                  <span>Download resume</span>
                </a>
              </div>
            </div>
          </nav>

          <div className="hero-stats">
            {STATS.map(({ value: Icon, label }: StatProps) => (
              <div className="hero-stat" key={label}>
                <strong>{typeof Icon === "string" ? Icon : <Icon size={40} />}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card" aria-hidden="true">
            <div className="hero-card-top">
              <span />
              <span />
              <span />
            </div>
            <h2 className="hero-letter">R</h2>
            <ul className="hero-card-bottom">
              <li>React</li>
              <li>CSS</li>
              <li>TS</li>
            </ul>
          </div>
          <AvailabilityCard />
        </div>
      </div>

      <a className="scroll-indicator" href="#work" title="Scroll to projects" aria-label="Scroll to projects">
        <span>Scroll</span>
        <span className="scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
