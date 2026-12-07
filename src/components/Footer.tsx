import React from "react";
import { CornerRightUp, Download, FileUser } from "lucide-react";
import { RESUME_PDF_FILE } from "../core/config";

export default function SiteFooter(): React.JSX.Element {
  const resumeUrl = `${import.meta.env.BASE_URL}${RESUME_PDF_FILE}`;

  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-primary">
          <div className="footer-brand">
            <a className="logo" href="#home" aria-label="Go to homepage">
              <span className="logo-mark">R</span>
              <span className="logo-text">Rayyan</span>
            </a>
            <p>Building thoughtful digital experiences.</p>
          </div>

          <nav className="footer-navigation" aria-label="Footer navigation">
            <a
              href={resumeUrl}
              className="footer-link"
              target="_blank"
              rel="noopener noreferrer"
              title="View Resume/CV in a new tab"
            >
              <FileUser size={15} aria-hidden="true" />
              View Resume/CV
            </a>
            <a
              href={resumeUrl}
              className="footer-link footer-download-resume"
              download="Rayyan_Ahmed_CV.pdf"
              title="Download Resume/CV PDF"
            >
              <Download size={15} aria-hidden="true" />
              Download Resume/CV
            </a>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>
            <span aria-hidden="true">©</span> {new Date().getFullYear()} Rayyan Ahmed Khan
          </p>
          <a className="footer-back-to-top" href="#home">
            Back to top
            <span aria-hidden="true">
              <CornerRightUp size={13} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
