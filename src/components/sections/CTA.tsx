"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-32 bg-[var(--bg-secondary)] relative overflow-hidden" ref={ref}>
      {/* Background atmosphere */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(74,158,173,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div
          className={`max-w-3xl mx-auto text-center transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Decorative accent */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="h-px w-16 bg-[var(--accent)]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            <div className="h-px w-16 bg-[var(--accent)]" />
          </div>

          <h2
            className="font-[var(--font-display)] font-semibold text-[var(--text-primary)] leading-tight tracking-tight mb-6"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Ready to engage
            <br />
            a high-performance team?
          </h2>

          <p className="text-base font-light text-[var(--text-secondary)] leading-relaxed mb-12 max-w-lg mx-auto">
            Tell us about your challenge. We respond within 48 hours with a
            structured preliminary assessment — no sales calls, no commitment
            required.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="primary" size="lg">
              Submit a Brief
            </Button>
            <Button variant="secondary" size="lg">
              Schedule a Call
            </Button>
          </div>

          <p className="mt-8 text-xs font-light text-[var(--text-muted)] tracking-wide">
            Average first response: 24–48 hours · No commitment required
          </p>
        </div>
      </div>
    </section>
  );
}
