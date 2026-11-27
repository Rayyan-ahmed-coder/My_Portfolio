import React from "react";
import { CornerRightUp } from "lucide-react";

export default function SiteFooter(): React.JSX.Element {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <a className="logo" href="#home">
            <span className="logo-mark">R</span>
            <span className="logo-text">Rayyan</span>
          </a>
          <p>Building for the web.</p>
        </div>

        <div className="footer-right">
          <p>
            <span aria-hidden="true">©</span> {new Date().getFullYear()} Rayyan Ahmed. Built with care.
          </p>
          <a href="#home" className="footer-scroll-to-top">
            Back to top
            <span>
              <CornerRightUp size={13} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
