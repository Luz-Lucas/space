"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[rgba(8,12,16,0.92)] backdrop-blur-md border-b border-[var(--border)]"
          : "bg-transparent"
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Wordmark */}
        <a
          href="#"
          className="font-[var(--font-display)] font-semibold text-base tracking-widest uppercase text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
        >
          Orion<span className="text-[var(--accent)]">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="text-sm font-[var(--font-display)] font-medium tracking-wide text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="secondary" size="sm">
            Contact
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span
            className={`block h-px bg-[var(--text-primary)] transition-all duration-300 ${open ? "w-5 rotate-45 translate-y-[5px]" : "w-5"}`}
          />
          <span
            className={`block h-px bg-[var(--text-primary)] transition-all duration-300 ${open ? "w-0 opacity-0" : "w-4"}`}
          />
          <span
            className={`block h-px bg-[var(--text-primary)] transition-all duration-300 ${open ? "w-5 -rotate-45 -translate-y-[5px]" : "w-5"}`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[rgba(8,12,16,0.98)] backdrop-blur-md border-t border-[var(--border)] px-6 py-6">
          <ul className="flex flex-col gap-5" role="list">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-[var(--font-display)] font-medium tracking-wide text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Button variant="secondary" size="sm" className="w-full">
              Contact
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
