import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function Positioning() {
  return (
    <section id="index" className="relative py-28 md:py-44">

      {/* Top divider */}
      <div className="rule mb-0" />

      <Container className="pt-20 md:pt-32 pb-20 md:pb-32">

        {/* Section label */}
        <Reveal>
          <div className="flex items-center gap-6 mb-14 md:mb-20">
            <span className="label">001</span>
            <div className="w-8 h-px bg-[var(--text-muted)]" />
            <span className="label">Positioning</span>
          </div>
        </Reveal>

        {/* Two-column statement */}
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-end">

          {/* Large statement — left-heavy */}
          <Reveal delay={80} className="md:col-span-8">
            <h2
              className="type-display font-[var(--font-display)] text-[var(--text-primary)]"
            >
              We turn university<br />
              rigor into{" "}
              <span
                className="text-[var(--text-secondary)]"
                style={{ fontWeight: 400 }}
              >
                commercial<br />certainty.
              </span>
            </h2>
          </Reveal>

          {/* Supporting copy — right column, bottom-aligned */}
          <Reveal delay={200} className="md:col-span-4">
            <p className="text-[14px] font-light leading-[1.8] text-[var(--text-secondary)] max-w-sm">
              Orion is not a student club. It is a federally accredited practice
              staffed by selected analysts — operating under professional discipline,
              measured on outcomes, accountable to clients.
            </p>
            <div className="mt-8 w-8 h-px bg-[var(--text-muted)]" />
            <p className="mt-4 label">Brazil Júnior Network · Federally Accredited</p>
          </Reveal>
        </div>

      </Container>

      {/* Bottom divider */}
      <div className="rule" />
    </section>
  );
}
