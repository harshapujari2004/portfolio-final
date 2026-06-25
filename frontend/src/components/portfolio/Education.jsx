import React from "react";
import { motion } from "framer-motion";
import { EDUCATION } from "../../data/portfolio";

export default function Education() {
  return (
    <section
      id="education"
      data-testid="education-section"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20"
    >
      <div className="font-label text-[var(--rust)] mb-8">02 — Education</div>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-display text-[10vw] md:text-[6vw] lg:text-[5.5rem] leading-[0.98] tracking-tight text-[var(--ink)] max-w-5xl mb-6"
      >
        Where the{" "}
        <span className="font-display-italic text-[var(--rust)]">
          training
        </span>{" "}
        happened.
      </motion.h2>
      <p className="font-instrument italic text-[var(--ink-soft)] text-xl md:text-2xl max-w-3xl mb-16">
        Five years of Integrated BBA + MBA, with a dual specialisation chosen
        on purpose &mdash; brand instinct on one side, people systems on the
        other.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
        {EDUCATION.map((e, i) => (
          <motion.div
            key={`${e.school}-${e.period}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            data-testid={`edu-item-${i}`}
            className="border-t border-[var(--ink)]/30 pt-5 group"
          >
            <div className="font-label text-[var(--muted)]">{e.period}</div>
            <h4 className="font-display text-2xl md:text-3xl text-[var(--ink)] mt-3 leading-tight group-hover:text-[var(--rust)] transition-colors">
              {e.school}
            </h4>
            <div className="font-instrument italic text-[var(--rust)] mt-2">
              {e.qualification}
            </div>
            <div className="text-[var(--ink-soft)] text-sm mt-1.5 leading-relaxed">
              {e.detail}
            </div>
            <div className="font-label text-[var(--muted)] mt-4">
              {e.location}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
