import React from "react";
import { QuoteProvider } from "./components/QuoteContext";
import WhatsAppButton from "./components/WhatsAppButton";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import ScrollProgress from "./components/ScrollProgress";
import MobileActionBar from "./components/MobileActionBar";

import TopBar from "./sections/TopBar";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import Stats from "./sections/Stats";
import About from "./sections/About";
import Rise from "./sections/Rise";
import Services from "./sections/Services";
import Solutions from "./sections/Solutions";
import Estimator from "./sections/Estimator";
import Anatomy from "./sections/Anatomy";
import Process from "./sections/Process";
import Comparison from "./sections/Comparison";
import Industries from "./sections/Industries";
import Projects from "./sections/Projects";
import PromiseBand from "./sections/Promise";
import Faq from "./sections/Faq";
import Footer from "./sections/Footer";

/**
 * Page flow. To move, hide or swap a section, just edit this list.
 */
export default function App() {
  return (
    <QuoteProvider>
      <Preloader />
      <ScrollProgress />
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Rise />
        <Services />
        <PromiseBand />
        <Solutions />
        <Estimator />
        <Process />
        <Anatomy />

        <Projects />
        <Industries />

        <Faq />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileActionBar />
      <Cursor />
    </QuoteProvider>
  );
}
