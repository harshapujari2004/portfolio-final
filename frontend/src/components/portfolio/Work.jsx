import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import DOMPurify from "dompurify";
import { CASE_STUDIES, MOCK_CAMPAIGNS, FEATURED_PROJECT } from "../../data/portfolio";

// Sanitize inline HTML before rendering (e.g. em-dashes / <em> markup in deck blurbs).
// Restrict to a tiny, safe subset of formatting tags — no scripts, no event handlers.
const SANITIZE_CONFIG = {
  ALLOWED_TAGS: ["em", "i", "strong", "b", "br", "span"],
  ALLOWED_ATTR: [],
};
const sanitize = (html) => DOMPurify.sanitize(html || "", SANITIZE_CONFIG);

function FeaturedCard() {
  const item = FEATURED_PROJECT;
  return (
    <motion.a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
      data-testid="featured-project-card"
      className="group block border border-[var(--ink)]/20 bg-[var(--paper)] hover:border-[var(--rust)] transition-all duration-500 overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Live iframe preview */}
        <div className="lg:col-span-7 relative overflow-hidden bg-[var(--cream-2)] order-2 lg:order-1">
          <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[520px]">
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <iframe
                src={item.link}
                title="Cafe Jaipur Growth — Live Preview"
                loading="lazy"
                className="block border-0"
                style={{
                  width: "1440px",
                  height: "900px",
                  transform: "scale(0.62)",
                  transformOrigin: "top left",
                  pointerEvents: "none",
                }}
              />
            </div>
            <div className="absolute inset-0 bg-transparent group-hover:bg-[var(--ink)]/[0.02] transition-colors" />
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--ink)] text-[var(--cream)] font-label">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--rust)] animate-pulse" />
                Live Website
              </span>
              <span className="font-label text-[var(--ink)] bg-[var(--cream)]/85 backdrop-blur px-3 py-1.5 rounded-full hidden md:inline">
                cafe-jaipur-growth.emergent.host
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between order-1 lg:order-2 lg:min-h-[520px]">
          <div>
            <div className="flex items-baseline justify-between mb-8">
              <div className="font-label text-[var(--rust)]">
                ✦ Featured Project
              </div>
              <div className="w-10 h-10 rounded-full border border-[var(--ink)] flex items-center justify-center group-hover:bg-[var(--rust)] group-hover:border-[var(--rust)] transition-all duration-500">
                <ArrowUpRight
                  size={16}
                  className="text-[var(--ink)] group-hover:text-[var(--cream)] group-hover:-rotate-45 transition-all"
                />
              </div>
            </div>

            <div className="font-label text-[var(--muted)] mb-3">
              {item.type}
            </div>
            <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-[var(--ink)] group-hover:text-[var(--rust)] leading-[0.98] transition-colors">
              {item.title.split(" — ")[0]} —{" "}
              <span className="font-display-italic">
                {item.title.split(" — ")[1] || ""}
              </span>
            </h3>
            <div className="font-instrument italic text-[var(--ink-soft)] text-base md:text-lg mt-3">
              {item.subtitle}
            </div>

            <p className="mt-6 text-[var(--ink-soft)] text-base leading-relaxed">
              {item.blurb}
            </p>
          </div>

          <div className="mt-10 pt-5 border-t border-[var(--line)] font-label text-[var(--ink)] flex items-center justify-between">
            <span>Open the live website</span>
            <span className="text-[var(--rust)]">↗</span>
          </div>
        </div>
      </div>
    </motion.a>
  );
}

function DeckCard({ item, index, total }) {
  return (
    <motion.a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.06 }}
      data-testid={`work-card-${item.id}`}
      className="card-warm group relative flex flex-col p-7 md:p-9 min-h-[340px]"
    >
      <div className="flex items-start justify-between mb-10">
        <span className="font-label text-[var(--muted)]">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <span className="w-10 h-10 rounded-full border border-[var(--ink)] flex items-center justify-center group-hover:bg-[var(--rust)] group-hover:border-[var(--rust)] transition-all duration-500">
          <ArrowUpRight
            size={16}
            className="text-[var(--ink)] group-hover:text-[var(--cream)] group-hover:-rotate-45 transition-all"
          />
        </span>
      </div>

      <div className="flex-1">
        <div className="font-label text-[var(--rust)] mb-3">{item.type}</div>
        <h3 className="font-display text-2xl md:text-3xl text-[var(--ink)] group-hover:text-[var(--rust)] leading-tight transition-colors">
          {item.title}
        </h3>
        <div
          className="font-instrument italic text-[var(--ink-soft)] text-base mt-2"
          dangerouslySetInnerHTML={{ __html: sanitize(item.subtitle) }}
        />
        <p
          className="mt-4 text-[var(--ink-soft)] text-sm md:text-base leading-relaxed"
          dangerouslySetInnerHTML={{ __html: sanitize(item.blurb) }}
        />
      </div>

      <div className="mt-6 pt-4 border-t border-[var(--line)] font-label text-[var(--muted)] flex items-center justify-between">
        <span>View deck on Canva</span>
        <span className="text-[var(--rust)]">↗</span>
      </div>
    </motion.a>
  );
}

export default function Work() {
  return (
    <section
      id="decks"
      data-testid="work-section"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-[var(--cream-2)]"
    >
      <div className="font-label text-[var(--rust)] mb-8">
        05 — Selected Decks
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-display text-[10vw] md:text-[6vw] lg:text-[5.5rem] leading-[0.98] tracking-tight text-[var(--ink)] max-w-5xl mb-6"
      >
        The decks, briefs &amp;{" "}
        <span className="font-display-italic text-[var(--rust)]">
          the receipts behind them.
        </span>
      </motion.h2>
      <p className="font-instrument italic text-[var(--ink-soft)] text-xl md:text-2xl max-w-3xl mb-14">
        A growing archive of the strategy work I&rsquo;ve shipped &mdash; a
        featured pitch website, college case studies and original mock
        campaigns. Every deck opens on Canva, the featured project opens as a
        live site.
      </p>

      {/* Featured Project */}
      <div className="mb-20 md:mb-24">
        <FeaturedCard />
      </div>

      {/* Case Studies */}
      <div className="mb-20 md:mb-24">
        <div className="flex items-baseline justify-between gap-4 mb-8 border-b border-[var(--line)] pb-4">
          <div>
            <div className="font-label text-[var(--muted)] mb-2">
              Chapter I
            </div>
            <h3 className="font-display text-3xl md:text-5xl text-[var(--ink)]">
              Case{" "}
              <span className="font-display-italic text-[var(--rust)]">
                Studies
              </span>
            </h3>
          </div>
          <div className="font-label text-[var(--muted)] hidden md:block">
            {CASE_STUDIES.length} pieces &middot; classroom-tested
          </div>
        </div>
        <p className="font-instrument italic text-[var(--ink-soft)] text-lg max-w-2xl mb-10">
          Brand teardowns, competitive analyses and strategic decisions
          examined deck-by-deck across two years of MBA marketing coursework.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {CASE_STUDIES.map((item, i) => (
            <DeckCard
              key={item.id}
              item={item}
              index={i}
              total={CASE_STUDIES.length}
            />
          ))}
        </div>
      </div>

      {/* Mock Campaigns */}
      <div>
        <div className="flex items-baseline justify-between gap-4 mb-8 border-b border-[var(--line)] pb-4">
          <div>
            <div className="font-label text-[var(--muted)] mb-2">
              Chapter II
            </div>
            <h3 className="font-display text-3xl md:text-5xl text-[var(--ink)]">
              Mock{" "}
              <span className="font-display-italic text-[var(--rust)]">
                Campaigns
              </span>
            </h3>
          </div>
          <div className="font-label text-[var(--muted)] hidden md:block">
            {MOCK_CAMPAIGNS.length} pieces &middot; built from scratch
          </div>
        </div>
        <p className="font-instrument italic text-[var(--ink-soft)] text-lg max-w-2xl mb-10">
          Original campaign concepts I&rsquo;ve developed end-to-end &mdash;
          insight, idea, and the brand story stitched around it.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {MOCK_CAMPAIGNS.map((item, i) => (
            <DeckCard
              key={item.id}
              item={item}
              index={i}
              total={MOCK_CAMPAIGNS.length}
            />
          ))}
        </div>
      </div>

      <p className="mt-20 text-center font-instrument italic text-[var(--muted)] text-lg">
        <span className="sparkle mr-2">✦</span>
        More decks land here as the work ships.
      </p>
    </section>
  );
}
