import React from "react";
import { usePageMeta } from "../lib/router";
import Hero from "../sections/Hero";
import Stats from "../sections/Stats";
import About from "../sections/About";
import Rise from "../sections/Rise";
import Services from "../sections/Services";
import Solutions from "../sections/Solutions";
import Estimator from "../sections/Estimator";
import Anatomy from "../sections/Anatomy";
import Process from "../sections/Process";
import Industries from "../sections/Industries";
import Projects from "../sections/Projects";
import PromiseBand from "../sections/Promise";
import Faq from "../sections/Faq";

/** Home page. To move, hide or swap a section, just edit this list. */
export default function Home() {
  usePageMeta(
    "B M Structural Engineering Solutions | PEB, Steel Structures & Roofing, Bengaluru",
    "Turnkey pre-engineered buildings, structural fabrication & erection, tubular structures, pyramids and roofing sheets in Bengaluru.",
  );
  return (
    <>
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
    </>
  );
}
