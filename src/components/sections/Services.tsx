"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { Tag } from "@/components/ui/Tag";

const services = [
  {
    area: "Strategy & Management",
    disciplines: [
      "Market entry analysis",
      "Competitive positioning",
      "Business process redesign",
      "Organizational diagnostics",
      "Feasibility studies",
    ],
    accent: false,
  },
  {
    area: "Data & Analytics",
    disciplines: [
      "Business intelligence dashboards",
      "Statistical modeling",
      "Demand forecasting",
      "KPI architecture",
      "Performance reporting",
    ],
    accent: true,
  },
  {
    area: "Engineering & Systems",
    disciplines: [
      "Systems requirements mapping",
      "Process automation",
      "Digital transformation roadmaps",
      "Technology selection consulting",
      "Prototype development",
    ],
    accent: false,
  },
  {
    area: "Financial & Operational",
    disciplines: [
      "Financial modeling",
      "Cost structure analysis",
      "Working capital optimization",
      "Supplier assessment",
      "Operational audits",
    ],
    accent: false,
  },
];

export function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-32 bg-[var(--bg-primary)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <Tag className="mb-6">Areas of Expertise</Tag>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="font-[var(--font-display)] font-semibold text-[var(--text-primary)] leading-tight tracking-tight"
              style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)" }}
            >
              Four practice areas.
              <br />
              One delivery standard.
            </h2>
            <p className="max-w-sm text-sm font-light text-[var(--text-secondary)] leading-relaxed">
              Each engagement draws from one or multiple areas, assembled into a
              cross-functional team matched to the client's specific mandate.
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 border border-[var(--border)]">
          {services.map(({ area, disciplines, accent }, i) => (
            <div
              key={area}
              className={`p-8 border-r border-[var(--border)] last:border-r-0 relative overflow-hidden group transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              } ${accent ? "bg-[var(--bg-surface)]" : ""}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Hover accent line top */}
              <div className="absolute top-0 inset-x-0 h-[1px] bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <h3 className="font-[var(--font-display)] font-semibold text-sm tracking-wide text-[var(--text-primary)] mb-6 uppercase">
                {area}
              </h3>

              <ul className="flex flex-col gap-3" role="list">
                {disciplines.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-light text-[var(--text-secondary)]"
                  >
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--accent)] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
