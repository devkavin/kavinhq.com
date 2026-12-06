import React from "react";
import ContactBand from "../components/home/ContactBand";
import Faq from "../components/home/Faq";
import Hero from "../components/home/Hero";
import Process from "../components/home/Process";
import SelectedWork from "../components/home/SelectedWork";
import ServiceMarquee from "../components/home/ServiceMarquee";
import ServicesBento from "../components/home/ServicesBento";
import { Introduction, Principles } from "../components/home/StudioNotes";
import TrustRow from "../components/home/TrustRow";
import PageTransition from "../components/layout/PageTransition";
import Seo from "../components/layout/Seo";

export default function HomePage() {
  return (
    <PageTransition>
      <Seo title="KAVINHQ" description="Kavin designs and builds fast, search-ready websites, e-commerce stores and custom web experiences." />
      <main id="main">
        <Hero />
        <ServiceMarquee />
        <Introduction />
        <SelectedWork />
        <ServicesBento />
        <Process />
        <Principles />
        <TrustRow />
        <Faq />
        <ContactBand />
      </main>
    </PageTransition>
  );
}
