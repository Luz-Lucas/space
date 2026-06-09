const footerLinks = {
  Services: ["Strategy & Management", "Data & Analytics", "Engineering & Systems", "Financial & Operational"],
  Organization: ["About Orion", "Our Process", "Become a Member", "Brazil Júnior"],
  Legal: ["Privacy Policy", "Terms of Engagement", "Accreditation"],
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--bg-primary)] border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid lg:grid-cols-[1.5fr_repeat(3,1fr)] gap-12 mb-16">
          {/* Brand */}
          <div>
            <p className="font-[var(--font-display)] font-semibold text-base tracking-widest uppercase text-[var(--text-primary)] mb-4">
              Orion<span className="text-[var(--accent)]">.</span>
            </p>
            <p className="text-sm font-light text-[var(--text-secondary)] leading-relaxed max-w-xs">
              A high-performance junior enterprise delivering strategic
              consulting, analytics, and engineering solutions from within the
              university ecosystem.
            </p>
            <p className="mt-6 text-xs tracking-widest uppercase text-[var(--text-muted)] font-[var(--font-display)]">
              Brazil Júnior Certified
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <p className="text-xs tracking-widest uppercase font-[var(--font-display)] font-semibold text-[var(--text-muted)] mb-5">
                {group}
              </p>
              <ul className="flex flex-col gap-3" role="list">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm font-light text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[var(--border)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs font-light text-[var(--text-muted)]">
            © {year} Orion Empresa Júnior. All rights reserved.
          </p>
          <p className="text-xs font-light text-[var(--text-muted)]">
            Affiliated with the Federal University of Technology · Brazil Júnior Network
          </p>
        </div>
      </div>
    </footer>
  );
}
