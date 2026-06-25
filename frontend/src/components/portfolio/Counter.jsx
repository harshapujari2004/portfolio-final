import React, { useEffect, useRef, useState } from "react";

export default function Counter({ value, duration = 1.4 }) {
  const wrapperRef = useRef(null);
  const spanRef = useRef(null);
  const [started, setStarted] = useState(false);

  const numericMatch = String(value).match(/[\d,.]+/);
  const target = numericMatch ? Number(numericMatch[0].replace(/,/g, "")) : 0;
  const prefix = numericMatch ? String(value).slice(0, numericMatch.index) : "";
  const tail = numericMatch
    ? String(value).slice(numericMatch.index + numericMatch[0].length)
    : "";

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    if (target === 0) {
      if (spanRef.current) spanRef.current.textContent = String(value);
      return;
    }

    // Init with target value displayed (so SSR/static views still show correct number).
    if (spanRef.current && !started) {
      spanRef.current.textContent = `${prefix}0${tail}`;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, value, prefix, tail, started]);

  useEffect(() => {
    if (!started || !spanRef.current || target === 0) return;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - t, 3);
      const cur = Math.floor(target * eased);
      if (spanRef.current) {
        spanRef.current.textContent = `${prefix}${cur.toLocaleString("en-IN")}${tail}`;
      }
      if (t < 1) raf = requestAnimationFrame(tick);
      else if (spanRef.current) {
        spanRef.current.textContent = `${prefix}${target.toLocaleString("en-IN")}${tail}`;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, target, duration, prefix, tail]);

  return (
    <span ref={wrapperRef}>
      <span ref={spanRef}>{value}</span>
    </span>
  );
}
