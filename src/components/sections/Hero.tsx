"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";

const MoonHero = dynamic(
  () => import("@/components/three/MoonHero").then((m) => m.MoonHero),
  { ssr: false }
);

const metrics = [
  { value: "120+", label: "Projects Delivered" },
  { value: "8yrs", label: "Operating History" },
  { value: "94%", label: "Client Retention" },
  { value: "40+", label: "Member Analysts" },
];

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background gradient atmosphere */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 70% 50%, rgba(74,158,173,0.07) 0%, transparent 65%)",
        }}
      />
      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(var(--text-primary) 1px, transparent 1px), linear-gradient(90deg, var(--text-primary) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* 3D Moon — right column, full height */}
      <div
        className="absolute right-0 top-0 bottom-0 w-[55%] md:w-[50%] pointer-events-auto"
        aria-hidden="true"
      >
        {mounted && <MoonHero />}
      </div>

      {/* Content — left column */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-12 pt-24 pb-16">
        <div className="max-w-2xl">
          {/* Tag */}
          <div
            className={`mb-8 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <Tag>Junior Enterprise · Est. 2016</Tag>
          </div>

          {/* Headline */}
          <h1
            className={`font-[var(--font-display)] font-semibold leading-[1.05] tracking-tight text-[var(--text-primary)] transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ fontSize: "clamp(2.6rem, 5.5vw, 4.5rem)" }}
          >
            Strategic
            <br />
            Intelligence.
            <br />
            <span className="text-[var(--accent)]">Applied.</span>
          </h1>

          {/* Sub */}
          <p
            className={`mt-6 text-base md:text-lg font-[var(--font-body)] font-light text-[var(--text-secondary)] leading-relaxed max-w-lg transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            Orion EJ connects university-grade analytical talent with structured
            delivery frameworks — producing measurable outcomes for companies
            that demand rigor over rhetoric.
          </p>

          {/* CTAs */}
          <div
            className={`mt-10 flex flex-wrap items-center gap-4 transition-all duration-700 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <Button variant="primary" size="md">
              Start a Project
            </Button>
            <Button variant="secondary" size="md">
              View Our Work
            </Button>
          </div>

          {/* Proof row */}
          <div
            className={`mt-14 pt-8 border-t border-[var(--border)] grid grid-cols-4 gap-4 transition-all duration-700 delay-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            {metrics.map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-1">
                <span className="font-[var(--font-display)] font-semibold text-xl md:text-2xl text-[var(--text-primary)]">
                  {value}
                </span>
                <span className="text-xs font-[var(--font-body)] text-[var(--text-muted)] leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 inset-x-0 h-32 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(to bottom, transparent, var(--bg-primary))",
        }}
      />
    </section>
  );
}
