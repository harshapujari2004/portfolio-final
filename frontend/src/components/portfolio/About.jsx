import React from "react";
import { motion } from "framer-motion";
import { LANGUAGES, PROFILE } from "../../data/portfolio";

export default function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-label text-[var(--rust)] mb-8"
      >
        02 — About
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="font-display text-[10vw] md:text-[6vw] lg:text-[5.5rem] leading-[0.98] tracking-tight text-[var(--ink)] max-w-5xl mb-20"
      >
        Built at the intersection of{" "}
        <span className="font-display-italic text-[var(--rust)]">
          brand instinct
        </span>{" "}
        and operational rigour.
      </motion.h2>

      <div className="grid grid-cols-12 gap-x-6 lg:gap-x-12 gap-y-16">
        {/* Long bio */}
        <div className="col-span-12 lg:col-span-7">
          <div className="space-y-6 text-[var(--ink-soft)] text-lg md:text-xl leading-[1.7] font-instrument">
            {PROFILE.longBio.map((para, i) => (
              <motion.p
                key={`longbio-${i}-${para.slice(0, 24)}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: i * 0.05 }}
                data-testid={`bio-paragraph-${i}`}
              >
                {para}
              </motion.p>
            ))}
          </div>
        </div>

        {/* Sidebar facts */}
        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-8 lg:gap-10">
            <div className="border-t border-[var(--line)] pt-5">
              <div className="font-label text-[var(--muted)] mb-3">
                Currently
              </div>
              <div className="font-display text-2xl text-[var(--ink)] leading-tight">
                McCann Worldgroup
              </div>
              <div className="text-sm font-instrument italic text-[var(--rust)] mt-1">
                Account Mgmt · Air India
              </div>
            </div>

            <div className="border-t border-[var(--line)] pt-5">
              <div className="font-label text-[var(--muted)] mb-3">Degree</div>
              <div className="font-display text-2xl text-[var(--ink)] leading-tight">
                BBA (Hons.) + MBA
              </div>
              <div className="text-sm font-instrument italic text-[var(--rust)] mt-1">
                Dual Specialisation: Marketing &amp; HR
              </div>
              <div className="text-sm text-[var(--muted)] mt-1">
                O.P. Jindal Global University
              </div>
            </div>

            <div className="border-t border-[var(--line)] pt-5">
              <div className="font-label text-[var(--muted)] mb-3">
                Languages
              </div>
              <ul className="space-y-1.5">
                {LANGUAGES.map((l) => (
                  <li
                    key={l.name}
                    className="flex items-baseline justify-between"
                  >
                    <span className="font-display text-lg text-[var(--ink)]">
                      {l.name}
                    </span>
                    <span className="text-[var(--muted)] font-instrument italic text-sm">
                      {l.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--rust)]/40 pt-5">
              <div className="font-label text-[var(--rust)] mb-3">
                Availability
              </div>
              <div className="font-instrument italic text-base text-[var(--ink)] leading-relaxed">
                Open to full-time brand, marketing &amp; operations roles —
                starting 2026.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
