import React, { useState, useEffect } from "react";
import { PROFILE } from "../../data/portfolio";
import { Download, Menu, X } from "lucide-react";

const links = [
  { href: "#education", label: "Education" },
  { href: "#experience", label: "Experience" },
  { href: "#fests", label: "Fests" },
  { href: "#decks", label: "Decks" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      data-testid="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-[var(--cream)]/85 border-b border-[var(--line)]"
          : "bg-transparent"
      }`}
    >
      <div className="px-6 md:px-12 lg:px-20 py-5 flex items-center justify-between">
        <a
          href="#top"
          data-testid="nav-logo"
          className="font-display text-2xl tracking-tight text-[var(--ink)] hover:text-[var(--rust)] transition-colors flex items-baseline gap-1"
        >
          Harsha<span className="sparkle">✦</span>
        </a>

        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              className="hover-underline font-label text-[var(--ink-soft)] hover:text-[var(--rust)] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href={PROFILE.resumePdf}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="download-resume-nav"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--ink)] text-[var(--cream)] font-label hover:bg-[var(--rust)] transition-all"
        >
          <Download size={13} />
          Resume
        </a>

        <button
          data-testid="nav-mobile-toggle"
          onClick={() => setOpen(!open)}
          className="md:hidden text-[var(--ink)]"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[var(--line)] bg-[var(--cream)]/95 backdrop-blur-xl px-6 py-6 space-y-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block font-label text-[var(--ink-soft)] hover:text-[var(--rust)]"
            >
              {l.label}
            </a>
          ))}
          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="download-resume-mobile"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--ink)] text-[var(--cream)] font-label"
          >
            <Download size={13} /> Resume
          </a>
        </div>
      )}
    </nav>
  );
}
