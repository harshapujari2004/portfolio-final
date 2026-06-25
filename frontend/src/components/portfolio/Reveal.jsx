import React from "react";
import { motion } from "framer-motion";

export function SectionLabel({ index, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-3 font-label text-[var(--rust)]"
    >
      <span className="font-instrument italic text-[var(--rust)] text-base normal-case tracking-normal">
        ({index})
      </span>
      <span className="block w-10 h-px bg-[var(--rust)]" />
      <span>{children}</span>
    </motion.div>
  );
}

// Reveals word-by-word. mode='inView' (default) or 'mount'
export function RevealText({ text, className = "", delay = 0, mode = "inView" }) {
  const words = text.split(" ");
  const motionProps =
    mode === "mount"
      ? { initial: { y: "110%" }, animate: { y: "0%" } }
      : {
          initial: { y: "110%" },
          whileInView: { y: "0%" },
          viewport: { once: true, margin: "-60px" },
        };
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom mr-[0.22em]">
          <motion.span
            className="inline-block"
            {...motionProps}
            transition={{
              duration: 0.8,
              delay: delay + i * 0.04,
              ease: [0.65, 0, 0.35, 1],
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

// Reveals characters
export function RevealChars({ text, className = "", delay = 0, stagger = 0.025 }) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((c, i) => (
        <span key={`${c}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.7,
              delay: delay + i * stagger,
              ease: [0.65, 0, 0.35, 1],
            }}
          >
            {c === " " ? "\u00A0" : c}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
