"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_ENTER: [number, number, number, number] = [0.12, 1, 0.3, 1];

export function Hero() {
  return (
    <section
      className="relative min-h-screen overflow-hidden flex flex-col"
      aria-label="Introduction"
    >
      {/* ── Planet ────────────────────────────────────────── */}
      <Planet />

      {/* ── Atmospheric horizon fog ───────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.4, ease: "easeOut", delay: 0.4 }}
        className="absolute inset-x-0 bottom-0 h-[55vh] pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to top, var(--void) 0%, rgba(4,6,18,0.70) 40%, transparent 100%)",
        }}
      />

      {/* ── Corner vignette ───────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            "radial-gradient(ellipse 120% 100% at 50% 50%, transparent 50%, rgba(0,0,7,0.65) 100%)",
        }}
      />

      {/* ── Content ───────────────────────────────────────── */}
      <Container className="relative z-20 flex flex-col flex-1 py-8 md:py-10">

        {/* Top meta strip */}
        <div className="flex items-center justify-between">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
            className="label"
          >
            Empresa Júnior · Est. 2016
          </motion.span>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.3 }}
            className="label hidden sm:block"
          >
            23°33′S 46°38′W · São Paulo
          </motion.span>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
            className="label sm:hidden"
          >
            São Paulo, BR
          </motion.span>
        </div>

        {/* Push headline down */}
        <div className="flex-1" />

        {/* Monumental wordmark */}
        <motion.h1
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: EASE_ENTER, delay: 0.15 }}
          className="type-mega font-[var(--font-display)] text-[var(--text-primary)] uppercase select-none"
        >
          Orion
        </motion.h1>

        {/* Bottom row */}
        <div className="mt-8 md:mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8 md:gap-12 pb-14 md:pb-20">

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease: EASE_OUT, delay: 0.55 }}
            className="type-headline font-[var(--font-display)] !font-light text-[var(--text-secondary)] max-w-[20ch]"
          >
            Strategic intelligence,<br />
            <span className="text-[var(--text-muted)]">commercially applied.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease: EASE_OUT, delay: 0.72 }}
            className="flex items-center gap-px shrink-0"
          >
            <a
              href="#contact"
              className="label !text-[var(--text-primary)] border border-[var(--line-strong)] px-7 py-4
                         hover:bg-[var(--text-primary)] hover:!text-[var(--void)]
                         transition-colors duration-500"
            >
              Begin a Brief
            </a>
            <a
              href="#index"
              className="label !text-[var(--text-secondary)] border border-[var(--line-strong)] border-l-0 px-7 py-4
                         hover:!text-[var(--text-primary)] transition-colors duration-500"
            >
              Index ↓
            </a>
          </motion.div>
        </div>

      </Container>

      {/* ── Scroll cue ────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut", delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="label">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[var(--text-muted)] to-transparent"
        />
      </motion.div>
    </section>
  );
}

/* ── CSS Planet ─────────────────────────────────────────────── */
function Planet() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 3.5, ease: "easeOut", delay: 0 }}
      className="absolute pointer-events-none select-none z-[5]"
      style={{
        bottom: "clamp(-280px, -22vh, -80px)",
        left: "50%",
        transform: "translateX(-50%)",
        width:  "clamp(540px, 88vw, 1120px)",
        height: "clamp(540px, 88vw, 1120px)",
      }}
      aria-hidden="true"
    >
      {/* Outer atmosphere halo */}
      <div
        className="absolute rounded-full"
        style={{
          inset: "-12%",
          background:
            "radial-gradient(circle at 44% 36%, rgba(60,100,240,0.09) 0%, transparent 55%)",
          filter: "blur(60px)",
        }}
      />

      {/* Blue glow ring */}
      <div
        className="absolute rounded-full"
        style={{
          inset: "-6%",
          background: "transparent",
          boxShadow: "0 0 100px 20px rgba(50,90,220,0.06)",
        }}
      />

      {/* Planet body */}
      <div
        className="absolute rounded-full overflow-hidden"
        style={{
          inset: 0,
          background:
            "radial-gradient(circle at 40% 32%, #111827 0%, #080c14 32%, #050710 58%, #020408 80%, #010205 100%)",
          boxShadow:
            "inset -80px -60px 160px rgba(0,0,5,0.97), inset 20px 18px 60px rgba(0,10,30,0.6), 0 0 60px rgba(20,40,120,0.08)",
        }}
      >
        {/* Surface mottling */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 28% 30%, rgba(0,0,0,0.30) 0 5%, transparent 9%), " +
              "radial-gradient(circle at 55% 42%, rgba(0,0,0,0.25) 0 7%, transparent 11%), " +
              "radial-gradient(circle at 40% 60%, rgba(0,0,0,0.22) 0 5%, transparent 9%), " +
              "radial-gradient(circle at 66% 62%, rgba(0,0,0,0.20) 0 4%, transparent 8%), " +
              "radial-gradient(circle at 22% 52%, rgba(0,0,0,0.18) 0 4%, transparent 8%)",
            mixBlendMode: "multiply",
          }}
        />

        {/* Lit polar highlight */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 40% at 40% 28%, rgba(160,185,240,0.10) 0%, transparent 100%)",
          }}
        />
      </div>

      {/* Atmospheric rim — cold blue */}
      <div
        className="absolute rounded-full"
        style={{
          inset: "-1px",
          background: "transparent",
          boxShadow: "inset 0 0 0 1px rgba(100,150,255,0.06)",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          inset: "-4px",
          background:
            "radial-gradient(circle at 40% 30%, rgba(80,130,255,0.08) 0%, transparent 60%)",
          filter: "blur(8px)",
        }}
      />

      {/* Warm limb light */}
      <div
        className="absolute rounded-full"
        style={{
          inset: 0,
          background:
            "radial-gradient(ellipse 45% 45% at 38% 30%, rgba(255,195,100,0.04) 0%, transparent 100%)",
        }}
      />
    </motion.div>
  );
}
