import React from "react";
import AboutSection from "./components/About";
import AnalyticsSection from "./components/Analytics";
import BuildApproach from "./components/BuildApproach";
import { CommandPanel } from "./components/CommandPanel";
import ContactSection from "./components/Contact";
import FeaturesSection from "./components/Features";
import SiteFooter from "./components/Footer";
import HeroSection from "./components/Hero";
import ImpactStrip from "./components/ImpactStrip";
import MainNavbar from "./components/MainNavbar";
import ScrollProgressIndicator from "./components/ScrollProgressIndicator";
import ScrollTopButton from "./components/ScrollTopButton";
import TechnologiesSection from "./components/Technologies";
import UpdateNotification from "./components/UpdateNotification";
import WorkSection from "./components/Work";
import { warn } from "./core/logger.js";
import "./css/style.css";

export default function App(): React.JSX.Element {
  if (typeof window === "undefined" || typeof document === "undefined") {
    warn("react", "Window or Document is undefined");
    return <></>;
  }

  return (
    <>
      <UpdateNotification />
      <ScrollProgressIndicator />
      <aside aria-label="Skip to main content utility">
        <nav>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
        </nav>
      </aside>
      <header className="site-header" id="site-header">
        <MainNavbar />
      </header>
      <main id="main-content">
        <HeroSection />
        <ImpactStrip />
        <WorkSection />
        <AboutSection />
        <TechnologiesSection />
        <BuildApproach />
        <FeaturesSection />
        <AnalyticsSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <CommandPanel />
      <aside aria-label="Scroll to top utility">
        <nav>
          <ScrollTopButton />
        </nav>
      </aside>
    </>
  );
}
