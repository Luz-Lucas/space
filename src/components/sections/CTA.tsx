import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden">

      <div className="rule" />

      {/* Faint planetary glow behind CTA */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 120%, rgba(40,70,200,0.07) 0%, transparent 70%)",
        }}
      />

      <Container className="relative z-10 py-36 md:py-56">

        <Reveal>
          <div className="flex items-center gap-6 mb-14 md:mb-20">
            <span className="label">005</span>
            <div className="w-8 h-px bg-[var(--text-muted)]" />
            <span className="label">Enquiry</span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="type-display font-[var(--font-display)] text-[var(--text-primary)] max-w-[14ch]">
            Tell us what{" "}
            <span className="text-[var(--text-secondary)]" style={{ fontWeight: 400 }}>
              needs solving.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={220} className="mt-16 md:mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-10">

            {/* Email */}
            <a
              href="mailto:studio@orion.ej"
              className="font-[var(--font-display)] text-[var(--text-primary)]
                         border-b border-[var(--line-strong)] pb-2
                         hover:border-[var(--text-primary)] transition-colors duration-500
                         group"
              style={{
                fontSize: "clamp(1.4rem, 3.2vw, 3rem)",
                letterSpacing: "-0.025em",
              }}
            >
              studio@orion.ej
              <span
                className="ml-3 text-[var(--text-muted)] group-hover:text-[var(--text-primary)]
                           transition-colors duration-500"
                style={{ fontSize: "0.6em" }}
              >
                ↗
              </span>
            </a>

            {/* Note */}
            <p className="label !text-[var(--text-secondary)] max-w-[28ch] leading-[1.9]">
              Response within 48 hours.<br />
              No commitment. No sales call.
            </p>
          </div>
        </Reveal>
      </Container>

      <div className="rule" />
    </section>
  );
}
