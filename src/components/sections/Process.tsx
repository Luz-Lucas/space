"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { Tag } from "@/components/ui/Tag";

const steps = [
  {
    step: "01",
    title: "Scoping & Diagnosis",
    duration: "Week 1",
    body: "Discovery call, stakeholder interviews, and problem structuring. We define the mandate, success criteria, and project boundaries before any work begins.",
  },
  {
    step: "02",
    title: "Team Assembly",
    duration: "Day 3–5",
    body: "A cross-functional team is selected by competency match — not availability. The project lead is confirmed alongside the client point of contact.",
  },
  {
    step: "03",
    title: "Research & Analysis",
    duration: "Weeks 2–4",
    body: "Structured data collection, primary and secondary research, model construction, and iterative internal review. Status updates provided weekly.",
  },
  {
    step: "04",
    title: "Synthesis & Delivery",
    duration: "Week 5–6",
    body: "Final outputs are validated, formatted, and presented in a structured review session. Deliverables include all working files and documentation.",
  },
  {
    step: "05",
    title: "Post-Delivery Support",
    duration: "+30 days",
    body: "We remain available for questions, clarifications, and implementation guidance for 30 days after project close at no additional cost.",
  },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="process" className="py-32 bg-[var(--bg-secondary)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div
          className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <Tag className="mb-6">How We Work</Tag>
          <h2
            className="font-[var(--font-display)] font-semibold text-[var(--text-primary)] leading-tight tracking-tight"
            style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)" }}
          >
            A structured process
            <br />
            <span className="text-[var(--text-secondary)] font-light">
              designed for transparency.
            </span>
          </h2>
        </div>

        {/* Steps — horizontal scroll on mobile, grid on desktop */}
        <div className="relative">
          {/* Connector line — desktop only */}
          <div
            className="hidden lg:block absolute top-[3.5rem] left-0 right-0 h-px bg-[var(--border)]"
            aria-hidden="true"
          />

          <div className="grid lg:grid-cols-5 gap-8">
            {steps.map(({ step, title, duration, body }, i) => (
              <div
                key={step}
                className={`flex flex-col transition-all duration-700 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Step node */}
                <div className="flex items-center gap-3 mb-6 lg:flex-col lg:items-start">
                  <div className="w-10 h-10 rounded-full border border-[var(--border-accent)] bg-[var(--bg-primary)] flex items-center justify-center shrink-0 relative z-10">
                    <span className="text-xs font-[var(--font-display)] font-semibold text-[var(--accent)]">
                      {step}
                    </span>
                  </div>
                  <span className="text-xs tracking-widest uppercase text-[var(--text-muted)] font-[var(--font-display)] lg:mt-2">
                    {duration}
                  </span>
                </div>

                <h3 className="font-[var(--font-display)] font-semibold text-sm text-[var(--text-primary)] mb-3">
                  {title}
                </h3>
                <p className="text-xs font-light text-[var(--text-secondary)] leading-relaxed">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
