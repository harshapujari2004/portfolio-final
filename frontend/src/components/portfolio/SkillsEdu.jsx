import React from "react";
import { motion } from "framer-motion";
import { SKILLS, TOOLKIT } from "../../data/portfolio";

const PILLAR_BLURB = {
  Marketing:
    "Brand strategy, integrated comms, copy and content — the front of the work, where ideas meet the consumer.",
  "Account & Client Servicing":
    "Briefs, status, stakeholders, deliverables — the discipline that turns a sharp idea into a shipped campaign.",
  "Analytics & Reporting":
    "Dashboards, performance reads, ROI lenses — translating campaign signal into decisions leadership actually uses.",
  "HR & Operations":
    "Recruitment workflows, onboarding, process design — the people and ops machinery behind any brand that scales.",
};

export default function Skills() {
  const groups = Object.entries(SKILLS);

  return (
    <section
      id="skills"
      data-testid="skills-section"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20"
    >
      <div className="font-label text-[var(--rust)] mb-8">06 — Skills</div>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-display text-[10vw] md:text-[6vw] lg:text-[5.5rem] leading-[0.98] tracking-tight text-[var(--ink)] max-w-5xl mb-6"
      >
        Four pillars,{" "}
        <span className="font-display-italic text-[var(--rust)]">
          one rounded marketer.
        </span>
      </motion.h2>
      <p className="font-instrument italic text-[var(--ink-soft)] text-xl md:text-2xl max-w-3xl mb-16">
        Built on a dual MBA in Marketing and HR &mdash; with the account
        servicing instincts and operational discipline to actually move a brief
        from deck to campaign.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-20">
        {groups.map(([group, items], i) => (
          <motion.div
            key={group}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: (i % 2) * 0.08 }}
            data-testid={`skill-group-${group.toLowerCase().replace(/[^a-z]/g, "-")}`}
            className="card-warm p-8 md:p-10"
          >
            <div className="flex items-baseline gap-4 mb-3">
              <span className="font-display-italic text-3xl text-[var(--rust)]">
                0{i + 1}
              </span>
              <h3 className="font-display text-2xl md:text-3xl lg:text-[2.25rem] text-[var(--ink)] leading-tight">
                {group}
              </h3>
            </div>
            <p className="font-instrument italic text-[var(--ink-soft)] text-base md:text-lg leading-snug mb-6 max-w-md">
              {PILLAR_BLURB[group]}
            </p>
            <div className="flex flex-wrap gap-1.5 md:gap-2">
              {items.map((s) => (
                <span
                  key={s}
                  className="text-xs tracking-[0.04em] px-3 py-1.5 rounded-full bg-[var(--cream)] border border-[var(--ink)]/15 text-[var(--ink-soft)]"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Toolkit row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        data-testid="skill-group-toolkit"
        className="border-t border-[var(--line)] pt-10"
      >
        <div className="flex items-baseline justify-between mb-6 flex-wrap gap-4">
          <div className="flex items-baseline gap-4">
            <span className="font-display-italic text-3xl text-[var(--rust)]">
              05
            </span>
            <h3 className="font-display text-2xl md:text-3xl lg:text-[2.25rem] text-[var(--ink)]">
              Day-to-day Toolkit
            </h3>
          </div>
          <p className="font-instrument italic text-[var(--ink-soft)] text-base md:text-lg max-w-md">
            The obvious-but-essential stack — fluent across every tool you&rsquo;d expect on a marketing team.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {TOOLKIT.map((t) => (
            <span
              key={t}
              className="text-xs tracking-[0.04em] px-3.5 py-2 rounded-full bg-[var(--ink)] text-[var(--cream)]"
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
