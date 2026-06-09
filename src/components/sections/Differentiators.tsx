"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { Tag } from "@/components/ui/Tag";

const differentiators = [
  {
    stat: "4.8/5",
    label: "Average NPS Score",
    body: "Consistently rated above agency benchmarks. Client trust is earned through delivery precision, not sales architecture.",
  },
  {
    stat: "≤7d",
    label: "Average Kickoff Time",
    body: "From signed proposal to assembled team and active project plan in under a week. Operational speed is a structural advantage.",
  },
  {
    stat: "100%",
    label: "Documented Methodology",
    body: "Every project follows a structured documentation standard. Clients receive full intellectual output, not just a final slide deck.",
  },
];

export function Differentiators() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      className="py-32 overflow-hidden"
      style={{ background: "var(--bg-secondary)" }}
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-20 items-center">
          {/* Left */}
          <div
            className={`transition-all duration-700 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <Tag className="mb-8">Why Orion</Tag>
            <h2
              className="font-[var(--font-display)] font-semibold text-[var(--text-primary)] leading-tight tracking-tight"
              style={{ fontSize: "clamp(1.8rem, 3vw, 2.8rem)" }}
            >
              Operational clarity
              <br />
              <span className="text-[var(--text-secondary)] font-light">
                is not a promise.
                <br />
                It&apos;s a process.
              </span>
            </h2>

            <p className="mt-8 text-sm font-light text-[var(--text-secondary)] leading-relaxed max-w-sm">
              Junior enterprises carry real competitive advantages: intellectual
              agility, multidisciplinary teams, and incentive structures that
              favor outcome over billing hours. We do not sell time. We sell
              impact.
            </p>

            {/* Decorative element */}
            <div className="mt-14 relative">
              <div className="w-full h-px bg-[var(--border)]" />
              <div className="absolute left-0 top-0 w-24 h-px bg-[var(--accent)]" />
            </div>
            <p className="mt-6 text-xs tracking-widest uppercase font-[var(--font-display)] text-[var(--text-muted)]">
              Brazil Júnior Certified · University of Technology Endorsed
            </p>
          </div>

          {/* Right — stat blocks */}
          <div className="flex flex-col gap-6">
            {differentiators.map(({ stat, label, body }, i) => (
              <div
                key={label}
                className={`flex gap-6 p-6 border border-[var(--border)] bg-[var(--bg-primary)] group hover:border-[var(--border-accent)] transition-all duration-500 ${
                  inView
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="shrink-0 text-right min-w-[4rem]">
                  <span className="font-[var(--font-display)] font-semibold text-2xl text-[var(--accent)] group-hover:text-[var(--text-primary)] transition-colors">
                    {stat}
                  </span>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5 leading-tight">
                    {label}
                  </p>
                </div>
                <div className="w-px bg-[var(--border)]" />
                <p className="text-sm font-light text-[var(--text-secondary)] leading-relaxed">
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
