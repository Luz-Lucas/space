import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const work = [
  { year: "2025", sector: "Agribusiness",  title: "Market Expansion Strategy" },
  { year: "2024", sector: "Capital",       title: "Financial Architecture"     },
  { year: "2024", sector: "Retail",        title: "Operational Audit"          },
  { year: "2023", sector: "Education",     title: "Digital Transformation"     },
];

export function Selected() {
  return (
    <section className="relative py-0">

      <Container className="pt-12 md:pt-16 pb-8">
        <Reveal className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="label">004</span>
            <div className="w-8 h-px bg-[var(--text-muted)]" />
            <span className="label">Selected</span>
          </div>
          <span className="label hidden sm:block">A partial index</span>
        </Reveal>
      </Container>

      <div className="border-t border-[var(--line)] mt-8">
        {work.map(({ year, sector, title }, i) => (
          <Reveal key={title} delay={i * 70}>
            <div
              className="group border-b border-[var(--line)] transition-all duration-700
                         hover:bg-[var(--raised)]"
            >
              <Container className="py-7 md:py-11 grid grid-cols-12 gap-4 items-center">

                {/* Year */}
                <span
                  className="col-span-2 md:col-span-1 label
                             group-hover:!text-[var(--text-secondary)] transition-colors duration-500"
                >
                  {year}
                </span>

                {/* Sector */}
                <span
                  className="col-span-3 md:col-span-2 label
                             group-hover:!text-[var(--text-secondary)] transition-colors duration-500"
                >
                  {sector}
                </span>

                {/* Title */}
                <h3
                  className="col-span-6 md:col-span-8 font-[var(--font-display)]
                             text-[var(--text-primary)] group-hover:text-white
                             transition-colors duration-500"
                  style={{
                    fontSize: "clamp(1.05rem, 2.2vw, 2.1rem)",
                    letterSpacing: "-0.022em",
                    fontWeight: 500,
                  }}
                >
                  {title}
                </h3>

                {/* Arrow */}
                <span
                  className="col-span-1 text-right text-[var(--text-muted)]
                             group-hover:text-[var(--text-primary)] group-hover:translate-x-1
                             transition-all duration-500"
                >
                  ↗
                </span>
              </Container>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
