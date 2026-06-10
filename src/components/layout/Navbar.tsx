"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Index",    href: "#index" },
  { label: "Practice", href: "#practice" },
  { label: "Contact",  href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-[rgba(0,0,7,0.72)] backdrop-blur-2xl border-b border-[var(--line)]"
          : ""
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 h-[64px] flex items-center justify-between">

        {/* Wordmark */}
        <a
          href="#"
          className="label !text-[var(--text-primary)] !tracking-[0.32em] hover:!text-[var(--silver)] transition-colors duration-500"
        >
          ORION
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-12" aria-label="Primary">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="label hover:!text-[var(--text-primary)] transition-colors duration-500"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden md:block label !text-[var(--text-muted)] hover:!text-[var(--text-primary)] transition-colors duration-500"
        >
          [ Enquire ]
        </a>

        {/* Mobile burger */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] p-2 -mr-2"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span
            className={`block w-[18px] h-px bg-[var(--text-primary)] transition-all duration-300 origin-center ${
              open ? "rotate-45 translate-y-[6px]" : ""
            }`}
          />
          <span
            className={`block w-[18px] h-px bg-[var(--text-primary)] transition-all duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-[18px] h-px bg-[var(--text-primary)] transition-all duration-300 origin-center ${
              open ? "-rotate-45 -translate-y-[6px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-[rgba(0,0,7,0.95)] backdrop-blur-2xl border-t border-[var(--line)]"
          >
            <nav className="flex flex-col gap-7 px-6 py-10" aria-label="Mobile">
              {links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="label !text-[15px] !tracking-[0.2em] !text-[var(--text-secondary)] hover:!text-[var(--text-primary)] transition-colors"
                >
                  {label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
