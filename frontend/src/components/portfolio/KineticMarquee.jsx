import React from "react";
import Marquee from "react-fast-marquee";

const items = [
  "Marketing",
  "Brand Strategy",
  "Client Servicing",
  "Operations",
  "Campaign Analytics",
  "Stakeholder Mgmt",
  "Content & Copy",
  "Process Design",
  "Data-backed Decisions",
];

export default function KineticMarquee({
  direction = "left",
  speed = 50,
  variant = "cream",
}) {
  const isDark = variant === "ink";
  return (
    <div
      data-testid={`marquee-${direction}`}
      className={`py-10 md:py-16 overflow-hidden border-y ${
        isDark
          ? "bg-[var(--ink)] border-[var(--ink)] text-[var(--cream)]"
          : "bg-[var(--cream-2)] border-[var(--line)] text-[var(--ink)]"
      }`}
    >
      <Marquee direction={direction} speed={speed} gradient={false}>
        {items.concat(items).map((it, i) => (
          <span key={`${it}-${i}`} className="inline-flex items-center mx-6">
            <span className="marquee-text">{it}</span>
            <span
              className={`mx-7 text-5xl md:text-7xl ${
                isDark ? "text-[var(--terracotta)]" : "text-[var(--rust)]"
              }`}
            >
              ✦
            </span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}
