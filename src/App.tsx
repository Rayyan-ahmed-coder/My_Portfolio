import React from "react";
import UpdateNotification from "./components/UpdateNotification";
import ScrollProgressIndicator from "./components/ScrollProgressIndicator";
import MainNavbar from "./components/MainNavbar";
import HeroSection from "./components/Hero";
import ImpactStrip from "./components/ImpactStrip";
import WorkSection from "./components/Work";
import TechnologiesSection from "./components/Technologies";
import AboutSection from "./components/About";
import BuildApproach from "./components/BuildApproach";
import FeaturesSection from "./components/Features";
import AnalyticsSection from "./components/Analytics";
import ContactSection from "./components/Contact";
import SiteFooter from "./components/Footer";
import { CommandPanel } from "./components/CommandPanel";
import "./css/style.css";
import ScrollTopButton from "./components/ScrollTopButton";

export default function App(): React.JSX.Element {
  if (typeof window === "undefined" || typeof document === "undefined") {
    console.warn("Window or Document is undefined");
    return <></>;
  }

  return (
    <>
      <UpdateNotification />
      <ScrollProgressIndicator />
      <aside aria-label="Skip to main content utility">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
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
        <ScrollTopButton />
      </aside>
    </>
  );
}
