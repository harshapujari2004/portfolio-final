import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Download, ArrowUpRight } from "lucide-react";
import { PROFILE } from "../../data/portfolio";

export default function Contact() {
  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-[var(--ink)] text-[var(--cream)]"
    >
      <div className="font-label text-[var(--terracotta)] mb-8">
        07 — Get in Touch
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="font-display text-[12vw] md:text-[8vw] lg:text-[7rem] leading-[0.92] tracking-tight text-[var(--cream)] max-w-5xl"
      >
        Let&rsquo;s build{" "}
        <span className="font-display-italic text-[var(--terracotta)]">
          something good.
        </span>
      </motion.h2>

      <p className="mt-10 font-instrument italic text-[var(--cream)]/85 text-xl md:text-2xl max-w-3xl leading-snug">
        Currently open to{" "}
        <span className="text-[var(--terracotta)]">
          full-time marketing, brand strategy, account management and client
          servicing roles
        </span>{" "}
        &mdash; starting 2026. Email and LinkedIn are quickest.
      </p>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
        <a
          href={`mailto:${PROFILE.email}`}
          data-testid="contact-email"
          className="group flex items-start justify-between gap-4 border border-[var(--cream)]/20 p-7 md:p-9 hover:bg-[var(--rust)] hover:border-[var(--rust)] transition-all duration-500"
        >
          <div>
            <div className="font-label text-[var(--cream)]/60">Email</div>
            <div className="font-display text-xl md:text-2xl text-[var(--cream)] mt-3 break-all">
              {PROFILE.email}
            </div>
          </div>
          <Mail
            className="text-[var(--terracotta)] group-hover:text-[var(--cream)] shrink-0 transition-colors"
            size={22}
          />
        </a>

        <a
          href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
          data-testid="contact-phone"
          className="group flex items-start justify-between gap-4 border border-[var(--cream)]/20 p-7 md:p-9 hover:bg-[var(--rust)] hover:border-[var(--rust)] transition-all duration-500"
        >
          <div>
            <div className="font-label text-[var(--cream)]/60">Phone</div>
            <div className="font-display text-xl md:text-2xl text-[var(--cream)] mt-3">
              {PROFILE.phone}
            </div>
          </div>
          <Phone
            className="text-[var(--terracotta)] group-hover:text-[var(--cream)] shrink-0 transition-colors"
            size={22}
          />
        </a>

        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="contact-linkedin"
          className="group flex items-start justify-between gap-4 border border-[var(--cream)]/20 p-7 md:p-9 hover:bg-[var(--rust)] hover:border-[var(--rust)] transition-all duration-500"
        >
          <div>
            <div className="font-label text-[var(--cream)]/60">LinkedIn</div>
            <div className="font-display text-xl md:text-2xl text-[var(--cream)] mt-3">
              /harsha-pujari
            </div>
          </div>
          <Linkedin
            className="text-[var(--terracotta)] group-hover:text-[var(--cream)] shrink-0 transition-colors"
            size={22}
          />
        </a>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href={PROFILE.resumePdf}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="download-resume-cta"
          className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[var(--rust)] text-[var(--cream)] font-label hover:bg-[var(--cream)] hover:text-[var(--ink)] transition-all"
        >
          <Download size={15} />
          Download Resume (PDF)
        </a>
        <a
          href={`mailto:${PROFILE.email}?subject=Opportunity%20for%20Harsha`}
          data-testid="email-cta"
          className="group inline-flex items-center gap-3 px-7 py-4 rounded-full border border-[var(--cream)]/40 text-[var(--cream)] font-label hover:border-[var(--terracotta)] hover:text-[var(--terracotta)] transition-all"
        >
          Send me a brief
          <ArrowUpRight
            size={15}
            className="group-hover:rotate-45 transition-transform"
          />
        </a>
      </div>

      <footer className="mt-24 pt-8 border-t border-[var(--cream)]/15 flex flex-col md:flex-row gap-3 justify-between font-label text-[var(--cream)]/60">
        <span>© Harsha Pujari · 2026</span>
        <span>Designed with intent · Gurugram, India</span>
        <span className="text-[var(--terracotta)]">✦</span>
      </footer>
    </section>
  );
}
