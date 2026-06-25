import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EXPERIENCE } from "../../data/portfolio";

function ExpCard({ exp, idx }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [25, -25]);

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
      data-testid={`experience-card-${exp.id}`}
      className="grid grid-cols-12 gap-x-6 lg:gap-x-10 gap-y-6 border-t border-[var(--line)] pt-10 md:pt-14"
    >
      {/* Left — small image + meta */}
      <div className="col-span-12 md:col-span-4 lg:col-span-3">
        <div className="font-label text-[var(--muted)] mb-2">
          {String(idx + 1).padStart(2, "0")} &nbsp;/&nbsp; {exp.period}
        </div>
        <div className="font-label text-[var(--muted)] mb-5">
          {exp.location}
        </div>
        <motion.div
          style={{ y: imgY }}
          className="relative aspect-[4/5] w-full max-w-[260px] overflow-hidden"
        >
          {exp.image ? (
            <motion.img
              src={exp.image}
              alt={exp.company}
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-[var(--paper)] border border-[var(--line)] p-6">
              <div className="font-display-italic text-6xl text-[var(--rust)] mb-2">
                0{idx + 1}
              </div>
              <div className="font-instrument italic text-base text-[var(--ink-soft)] text-center">
                {exp.client || exp.role}
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Right — content */}
      <div className="col-span-12 md:col-span-8 lg:col-span-9">
        <div className="font-label text-[var(--muted)] mb-2">
          {exp.role}
          {exp.client && (
            <>
              {" — for "}
              <span className="text-[var(--rust)]">{exp.client}</span>
            </>
          )}
        </div>
        <motion.h3
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--ink)] leading-[0.95] mb-5"
        >
          {exp.company}
        </motion.h3>
        <p className="font-instrument italic text-[var(--ink-soft)] text-xl md:text-2xl leading-snug mb-6 max-w-2xl">
          {exp.blurb}
        </p>
        <ul className="space-y-2.5 mb-6 max-w-2xl">
          {exp.bullets.map((b, i) => (
            <motion.li
              key={`${exp.id}-bullet-${i}`}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex gap-3 text-[var(--ink-soft)] text-base leading-relaxed"
            >
              <span className="mt-2.5 inline-block w-1.5 h-1.5 shrink-0 rounded-full bg-[var(--rust)]" />
              {b}
            </motion.li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          {exp.chips.map((c) => (
            <span
              key={c}
              className="text-[10px] tracking-[0.25em] uppercase px-3 py-1.5 rounded-full border border-[var(--ink)]/25 text-[var(--ink-soft)]"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      data-testid="experience-section"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-[var(--cream-2)]"
    >
      <div className="font-label text-[var(--rust)] mb-8">03 — Experience</div>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-display text-[10vw] md:text-[6vw] lg:text-[5.5rem] leading-[0.98] tracking-tight text-[var(--ink)] max-w-5xl mb-6"
      >
        Five rooms.{" "}
        <span className="font-display-italic text-[var(--rust)]">
          One operating system.
        </span>
      </motion.h2>
      <p className="font-instrument italic text-[var(--ink-soft)] text-xl md:text-2xl max-w-3xl mb-16">
        From a heritage agency floor to a fast-growing marketplace ops bay
        &mdash; the lessons stack on top of each other.
      </p>

      <div className="space-y-14 md:space-y-20">
        {EXPERIENCE.map((exp, idx) => (
          <ExpCard key={exp.id} exp={exp} idx={idx} />
        ))}
      </div>
    </section>
  );
}
