import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative">
      <Container className="py-14 flex flex-col md:flex-row md:items-end md:justify-between gap-12">

        {/* Brand block */}
        <div>
          <p className="label !text-[var(--text-primary)] !tracking-[0.32em] mb-3">ORION</p>
          <p className="label">Empresa Júnior · Brazil Júnior Network</p>
        </div>

        {/* Link columns */}
        <div className="flex flex-col sm:flex-row gap-12 sm:gap-20">
          <div className="flex flex-col gap-3">
            <span className="label !text-[var(--text-primary)]">Navigate</span>
            {[
              ["Positioning", "#index"],
              ["Practice",    "#practice"],
              ["Enquiry",     "#contact"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="label !text-[var(--text-secondary)] hover:!text-[var(--text-primary)] transition-colors duration-500"
              >
                {label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <span className="label !text-[var(--text-primary)]">Connect</span>
            {[
              ["LinkedIn",  "#"],
              ["Instagram", "#"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="label !text-[var(--text-secondary)] hover:!text-[var(--text-primary)] transition-colors duration-500"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </Container>

      <Container className="py-6 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <span className="label">© {year} Orion EJ</span>
        <span className="label">Accredited · São Paulo, Brazil</span>
      </Container>
    </footer>
  );
}
