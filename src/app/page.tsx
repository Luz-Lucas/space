import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Differentiators } from "@/components/sections/Differentiators";
import { Work } from "@/components/sections/Work";
import { Process } from "@/components/sections/Process";
import { Credibility } from "@/components/sections/Credibility";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="section-divider" />
        <About />
        <div className="section-divider" />
        <Services />
        <div className="section-divider" />
        <Differentiators />
        <div className="section-divider" />
        <Work />
        <div className="section-divider" />
        <Process />
        <div className="section-divider" />
        <Credibility />
        <div className="section-divider" />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
