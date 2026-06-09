"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { Tag } from "@/components/ui/Tag";

const stats = [
  { value: "120+", label: "Projects completed" },
  { value: "8", label: "Years in operation" },
  { value: "40+", label: "Active analysts" },
  { value: "15", label: "Industry sectors served" },
  { value: "R$1.2M+", label: "Client ROI generated" },
  { value: "94%", label: "Client retention rate" },
];

const partners = [
  "Federal University of Technology",
  "Brazil Júnior Network",
  "Regional Industry Federation",
  "State Innovation Agency",
  "Technology Park Consortium",
  "Graduate Research Institute",
];

export function Credibility() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-32 bg-[var(--bg-primary)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Stats row */}
        <div
          className={`mb-24 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <Tag className="mb-12">Impact in Numbers</Tag>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0 border border-[var(--border)]">
            {stats.map(({ value, label }, i) => (
              <div
                key={label}
                className={`px-7 py-8 border-r border-[var(--border)] last:border-r-0 transition-all duration-700 ${
                  inView ? "opacity-100" : "opacity-0"
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <p className="font-[var(--font-display)] font-semibold text-2xl text-[var(--text-primary)] mb-1">
                  {value}
                </p>
                <p className="text-xs font-light text-[var(--text-muted)] leading-tight">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Partners & affiliations */}
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div
            className={`transition-all duration-700 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
            style={{ transitionDelay: "200ms" }}
          >
            <h2
              className="font-[var(--font-display)] font-semibold text-[var(--text-primary)] leading-tight tracking-tight mb-6"
              style={{ fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)" }}
            >
              Embedded in the
              <br />
              <span className="text-[var(--text-secondary)] font-light">
                institutional ecosystem.
              </span>
            </h2>
            <p className="text-sm font-light text-[var(--text-secondary)] leading-relaxed max-w-md">
              Orion EJ holds formal recognition from the national Junior
              Enterprise movement and operates under the academic governance of
              its founding institution — ensuring accountability, continuity,
              and ethical compliance on every mandate.
            </p>
          </div>

          <div
            className={`grid grid-cols-2 gap-px bg-[var(--border)] transition-all duration-700 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
            style={{ transitionDelay: "300ms" }}
          >
            {partners.map((p) => (
              <div
                key={p}
                className="bg-[var(--bg-primary)] px-5 py-4 text-xs font-[var(--font-display)] text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors"
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
