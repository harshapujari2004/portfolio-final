import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { PROFILE } from "../../data/portfolio";

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative w-full pt-28 md:pt-36 pb-20 md:pb-28 px-6 md:px-12 lg:px-20"
    >
      {/* Top meta */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-wrap gap-3 justify-between font-label text-[var(--muted)] mb-12 md:mb-16"
      >
        <span>
          <span className="sparkle mr-2">✦</span>
          Portfolio &mdash; 2026
        </span>
        <span className="hidden md:inline">
          {PROFILE.location} &nbsp;/&nbsp; Class of 2026
        </span>
      </motion.div>

      <div className="grid grid-cols-12 gap-x-6 lg:gap-x-12 gap-y-10 items-center">
        {/* Left — Name + summary */}
        <div className="col-span-12 lg:col-span-7 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-label text-[var(--rust)] mb-5"
          >
            01 &mdash; Hi, I&rsquo;m
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.65, 0, 0.35, 1] }}
            data-testid="hero-name"
            className="font-display text-[15vw] md:text-[10.5vw] lg:text-[9.5rem] xl:text-[11rem] leading-[0.88] tracking-tight text-[var(--ink)]"
          >
            Harsha{" "}
            <span className="font-display-italic text-[var(--rust)]">
              Pujari.
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-7 font-instrument italic text-2xl md:text-3xl text-[var(--ink-soft)] leading-snug max-w-xl"
          >
            Brand, marketing &amp; account management strategist &mdash;{" "}
            <span className="text-[var(--rust)]">
              the kind who reads the dashboard before the brief, with client
              servicing in her bones.
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-8 space-y-4 max-w-xl text-[var(--ink-soft)] text-base md:text-lg leading-relaxed"
          >
            {PROFILE.shortBio.map((p, i) => (
              <p key={`bio-${i}-${p.slice(0, 20)}`} data-testid={`hero-summary-${i}`}>
                {p}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a
              href="#decks"
              data-testid="hero-view-work"
              className="pill-btn pill-btn-rust hover:text-[var(--cream)]"
            >
              <span className="relative z-10 inline-flex items-center gap-3">
                See the Decks
                <ArrowDownRight size={16} />
              </span>
            </a>
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-download-resume"
              className="pill-btn pill-btn-outline"
            >
              <span className="relative z-10 inline-flex items-center gap-3">
                <Download size={14} />
                Download Resume
              </span>
            </a>
          </motion.div>
        </div>

        {/* Right — Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.65, 0, 0.35, 1] }}
          className="col-span-12 lg:col-span-5 order-1 lg:order-2"
          data-testid="hero-portrait-wrapper"
        >
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto">
            <motion.img
              src={PROFILE.heroPortrait}
              alt="Harsha Pujari"
              data-testid="hero-portrait"
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.6, delay: 0.3, ease: [0.65, 0, 0.35, 1] }}
              className="w-full h-full object-cover"
              draggable={false}
            />
            <div className="absolute -bottom-3 left-3 right-3 flex justify-between items-end font-label text-[var(--ink)] bg-[var(--cream)] px-3 py-2">
              <span>Marketing × Operations</span>
              <span className="text-[var(--rust)]">✦&nbsp;2026</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stat row */}
      <div className="mt-24 md:mt-28 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 border-t border-[var(--line)] pt-10">
        {PROFILE.numbers.map((n, i) => (
          <motion.div
            key={n.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            data-testid={`hero-stat-${i}`}
          >
            <div className="font-display text-5xl md:text-6xl text-[var(--ink)] leading-none">
              {n.value}
            </div>
            <div className="font-label text-[var(--muted)] mt-3">{n.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
