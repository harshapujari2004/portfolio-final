import React, { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouse = { x: -100, y: -100 };
    let ringPos = { x: -100, y: -100 };
    let rafId;

    const move = (e) => {
      mouse = { x: e.clientX, y: e.clientY };
      dot.style.transform = `translate(${mouse.x}px, ${mouse.y}px) translate(-50%, -50%)`;
    };

    const animate = () => {
      ringPos.x += (mouse.x - ringPos.x) * 0.18;
      ringPos.y += (mouse.y - ringPos.y) * 0.18;
      ring.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(animate);
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (
        target.closest &&
        target.closest("a, button, [data-cursor='hover'], input, textarea, [role='button']")
      ) {
        ring.classList.add("hovered");
      } else {
        ring.classList.remove("hovered");
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", onMouseOver);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", onMouseOver);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
