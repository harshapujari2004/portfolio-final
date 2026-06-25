import React from "react";
import { motion } from "framer-motion";
import { FESTS } from "../../data/portfolio";

export default function Fests() {
  return (
    <section
      id="fests"
      data-testid="fests-section"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20"
    >
      <div className="font-label text-[var(--rust)] mb-8">04 — Campus Fests &amp; Events</div>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-display text-[10vw] md:text-[6vw] lg:text-[5.5rem] leading-[0.98] tracking-tight text-[var(--ink)] max-w-5xl mb-6"
      >
        Four fests,{" "}
        <span className="font-display-italic text-[var(--rust)]">
          2,200+ humans
        </span>{" "}
        — and the marketing × ops hybrid that built it.
      </motion.h2>
      <p className="font-instrument italic text-[var(--ink-soft)] text-xl md:text-2xl max-w-3xl mb-16">
        Where I learned to make decisions under pressure with imperfect
        information. The scoreboard below is the receipts.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {FESTS.map((f, i) => (
          <motion.article
            key={f.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: (i % 2) * 0.08 }}
            data-testid={`fest-card-${f.id}`}
            className="card-warm p-8 md:p-10"
          >
            <div className="flex items-baseline justify-between mb-2">
              <div className="font-label text-[var(--muted)]">{f.role}</div>
              <div className="font-label text-[var(--muted)]">{f.year}</div>
            </div>
            <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-[var(--ink)] leading-tight mt-4 mb-4">
              {f.title}
            </h3>
            <p className="font-instrument italic text-[var(--ink-soft)] text-lg md:text-xl leading-snug mb-8">
              {f.blurb}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-[var(--line)]">
              <div>
                <div className="font-display text-4xl md:text-5xl text-[var(--rust)] leading-none">
                  {f.metric}
                </div>
                <div className="font-label text-[var(--muted)] mt-2">
                  {f.metricLabel}
                </div>
              </div>
              <div>
                <div className="font-display text-4xl md:text-5xl text-[var(--ink)] leading-none">
                  {f.attendees}
                </div>
                <div className="font-label text-[var(--muted)] mt-2">
                  Attendees
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
