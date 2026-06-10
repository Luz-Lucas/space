import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const metrics = [
  { value: "120", suffix: "+", label: "Engagements delivered" },
  { value: "94",  suffix: "%", label: "Client retention rate" },
  { value: "08",  suffix: "yr", label: "Continuous practice"  },
];

export function Metrics() {
  return (
    <section className="relative py-0">

      <div className="rule" />

      <Container className="py-10 md:py-14">
        <Reveal className="flex items-center gap-6">
          <span className="label">003</span>
          <div className="w-8 h-px bg-[var(--text-muted)]" />
          <span className="label">Record</span>
        </Reveal>
      </Container>

      {/* Metric cells */}
      <div className="border-t border-[var(--line)] grid md:grid-cols-3">
        {metrics.map(({ value, suffix, label }, i) => (
          <Reveal key={label} delay={i * 110}>
            <div
              className={`px-6 md:px-10 lg:px-16 py-16 md:py-28 h-full
                ${i < metrics.length - 1 ? "md:border-r border-[var(--line)]" : ""}
                border-b border-[var(--line)]`}
            >
              {/* Number */}
              <p
                className="font-[var(--font-display)] font-bold text-[var(--text-primary)]
                           flex items-start leading-none"
                style={{
                  fontSize: "clamp(4rem, 12vw, 11rem)",
                  letterSpacing: "-0.06em",
                }}
              >
                {value}
                <span
                  className="text-[var(--text-muted)] font-normal tracking-normal"
                  style={{ fontSize: "0.28em", marginTop: "0.55em", marginLeft: "0.15em" }}
                >
                  {suffix}
                </span>
              </p>

              {/* Label */}
              <p className="label mt-8">{label}</p>

              {/* Thin accent line */}
              <div className="mt-6 w-6 h-px bg-[var(--text-muted)]" />
            </div>
          </Reveal>
        ))}
      </div>

      <div className="rule" />
    </section>
  );
}
