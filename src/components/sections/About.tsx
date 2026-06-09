"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { Tag } from "@/components/ui/Tag";

const pillars = [
  {
    number: "01",
    title: "Academic Foundation",
    body: "Rooted in one of Brazil's leading engineering and business programs. Every analyst applies the academic method to real operational problems.",
  },
  {
    number: "02",
    title: "Professional Rigor",
    body: "Structured workflows, documented methodologies, and managed delivery timelines — standard consulting practice, not classroom projects.",
  },
  {
    number: "03",
    title: "Business Orientation",
    body: "We measure success by client outcomes, not internal metrics. Strategic impact and measurable return on engagement define every mandate.",
  },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 bg-[var(--bg-secondary)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left — editorial text */}
          <div
            className={`transition-all duration-700 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <Tag className="mb-8">Who We Are</Tag>
            <h2
              className="font-[var(--font-display)] font-semibold text-[var(--text-primary)] leading-tight tracking-tight"
              style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
            >
              Not a student club.
              <br />
              <span className="text-[var(--text-secondary)] font-light">
                A high-performance
                <br />
                consulting unit.
              </span>
            </h2>

            <p className="mt-8 text-base font-light text-[var(--text-secondary)] leading-relaxed max-w-md">
              Orion EJ operates at the intersection of academic excellence and
              real-world delivery. Founded within the university ecosystem, we
              are formally recognized, federally accredited, and bound by the
              same professional ethics as established consultancies.
            </p>
            <p className="mt-5 text-base font-light text-[var(--text-secondary)] leading-relaxed max-w-md">
              Our members are selected through a competitive process, trained in
              structured methodologies, and managed under a performance-driven
              culture — producing outcomes that compete with firms many times
              our size.
            </p>

            <div className="mt-12 flex items-center gap-4">
              <div className="w-12 h-px bg-[var(--accent)]" />
              <span className="text-xs tracking-widest uppercase font-[var(--font-display)] text-[var(--text-muted)]">
                Affiliated · Brazil Júnior Network
              </span>
            </div>
          </div>

          {/* Right — pillars */}
          <div className="flex flex-col gap-0">
            {pillars.map(({ number, title, body }, i) => (
              <div
                key={number}
                className={`flex gap-6 py-8 border-b border-[var(--border)] last:border-0 transition-all duration-700 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${i * 120 + 200}ms` }}
              >
                <span className="font-[var(--font-display)] font-semibold text-xs tracking-widest text-[var(--accent)] mt-1 shrink-0">
                  {number}
                </span>
                <div>
                  <h3 className="font-[var(--font-display)] font-semibold text-base text-[var(--text-primary)] mb-2">
                    {title}
                  </h3>
                  <p className="text-sm font-light text-[var(--text-secondary)] leading-relaxed">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
