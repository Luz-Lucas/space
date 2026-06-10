import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const disciplines = [
  {
    n: "01",
    title: "Strategy",
    sub: "Positioning · Market Entry · Business Design",
    body:
      "Frameworks built on rigorous analysis. Clarity from complexity. Decisions that hold under pressure.",
  },
  {
    n: "02",
    title: "Intelligence",
    sub: "Data Modeling · Forecasting · Performance",
    body:
      "Numbers that narrate. Models that predict. Infrastructure for evidence-based leadership.",
  },
  {
    n: "03",
    title: "Systems",
    sub: "Automation · Architecture · Transformation",
    body:
      "Operations that scale. Technology that works in your reality, not against it.",
  },
];

export function Expertise() {
  return (
    <section id="practice" className="relative py-0">

      <Container className="pt-20 md:pt-28 pb-8">
        <Reveal className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="label">002</span>
            <div className="w-8 h-px bg-[var(--text-muted)]" />
            <span className="label">Practice</span>
          </div>
          <span className="label hidden sm:block">Three disciplines</span>
        </Reveal>
      </Container>

      {/* Discipline rows */}
      <div className="border-t border-[var(--line)] mt-8">
        {disciplines.map(({ n, title, sub, body }, i) => (
          <Reveal key={n} delay={i * 90}>
            <div
              className="group border-b border-[var(--line)] transition-colors duration-700
                         hover:bg-[var(--raised)]"
            >
              <Container className="py-10 md:py-16">
                <div className="grid grid-cols-12 gap-6 items-start">

                  {/* Number */}
                  <span
                    className="col-span-2 md:col-span-1 label pt-[0.5em]
                               group-hover:!text-[var(--text-secondary)] transition-colors duration-500"
                  >
                    {n}
                  </span>

                  {/* Title block */}
                  <div className="col-span-10 md:col-span-5">
                    <h3
                      className="type-headline font-[var(--font-display)] text-[var(--text-primary)] uppercase"
                    >
                      {title}
                    </h3>
                    <p className="label mt-3 !text-[var(--text-muted)]">{sub}</p>
                  </div>

                  {/* Body copy */}
                  <p
                    className="col-span-12 md:col-span-5 md:col-start-8 text-[13.5px] font-light
                               text-[var(--text-secondary)] leading-[1.85] md:pt-[0.4em]"
                  >
                    {body}
                  </p>
                </div>
              </Container>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
