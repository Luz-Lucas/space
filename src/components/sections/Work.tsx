"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { Tag } from "@/components/ui/Tag";

const cases = [
  {
    index: "001",
    sector: "Agribusiness",
    title: "Market Expansion Diagnosis",
    outcome: "Identified three viable market entry vectors across two states, projected +R$2.4M ARR potential. Client proceeded with Phase 1 rollout within 60 days.",
    tags: ["Strategy", "Market Research"],
    wide: true,
  },
  {
    index: "002",
    sector: "Tech Scale-up",
    title: "Financial Architecture Rebuild",
    outcome: "Restructured unit economics model for a Series A company. Reduced burn rate visibility lag from 30 days to real-time. Board presentation approved.",
    tags: ["Financial Modeling", "Analytics"],
    wide: false,
  },
  {
    index: "003",
    sector: "Retail",
    title: "Operational Efficiency Audit",
    outcome: "Mapped 14 redundant processes across store operations. Recommended automations projected to recover 680 man-hours per quarter.",
    tags: ["Operations", "Process Design"],
    wide: false,
  },
  {
    index: "004",
    sector: "Education",
    title: "Digital Transformation Roadmap",
    outcome: "Defined a 3-year technology adoption plan with vendor selection matrix and integration priorities. Risk-adjusted scenario modeling included.",
    tags: ["Systems", "Strategy"],
    wide: true,
  },
];

export function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="work" className="py-32 bg-[var(--bg-primary)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <div>
            <Tag className="mb-6">Selected Work</Tag>
            <h2
              className="font-[var(--font-display)] font-semibold text-[var(--text-primary)] leading-tight tracking-tight"
              style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)" }}
            >
              Projects with
              <br />
              documented results.
            </h2>
          </div>
          <p className="max-w-xs text-sm font-light text-[var(--text-secondary)] leading-relaxed">
            Outcomes, not abstractions. Every engagement produces a deliverable
            measured against a defined success criterion.
          </p>
        </div>

        {/* Case grid */}
        <div className="grid md:grid-cols-2 gap-px bg-[var(--border)]">
          {cases.map(({ index, sector, title, outcome, tags }, i) => (
            <div
              key={index}
              className={`bg-[var(--bg-primary)] p-10 group cursor-default hover:bg-[var(--bg-surface)] transition-all duration-500 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-8">
                <span className="text-xs tracking-widest text-[var(--text-muted)] font-[var(--font-display)] uppercase">
                  {sector}
                </span>
                <span className="text-xs tracking-widest text-[var(--text-muted)] font-[var(--font-display)]">
                  {index}
                </span>
              </div>

              <h3 className="font-[var(--font-display)] font-semibold text-lg text-[var(--text-primary)] mb-4">
                {title}
              </h3>
              <p className="text-sm font-light text-[var(--text-secondary)] leading-relaxed mb-8">
                {outcome}
              </p>

              <div className="flex flex-wrap gap-2 pt-6 border-t border-[var(--border)]">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs tracking-widest uppercase font-[var(--font-display)] text-[var(--text-muted)] px-3 py-1 border border-[var(--border)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
