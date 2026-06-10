import { Navbar }      from "@/components/layout/Navbar";
import { Footer }      from "@/components/layout/Footer";
import { Hero }        from "@/components/sections/Hero";
import { Positioning } from "@/components/sections/Positioning";
import { Expertise }   from "@/components/sections/Expertise";
import { Metrics }     from "@/components/sections/Metrics";
import { Selected }    from "@/components/sections/Selected";
import { CTA }         from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <Positioning />
        <Expertise />
        <Metrics />
        <Selected />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
