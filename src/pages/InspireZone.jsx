import { useMemo, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { BookOpen } from "@phosphor-icons/react/dist/csr/BookOpen";
import { CalendarBlank } from "@phosphor-icons/react/dist/csr/CalendarBlank";
import { MagnifyingGlass } from "@phosphor-icons/react/dist/csr/MagnifyingGlass";
import { Sparkle } from "@phosphor-icons/react/dist/csr/Sparkle";
import { FilePdf } from "@phosphor-icons/react/dist/csr/FilePdf";
import { Globe } from "@phosphor-icons/react/dist/csr/Globe";
import { UsersThree } from "@phosphor-icons/react/dist/csr/UsersThree";
import { Buildings } from "@phosphor-icons/react/dist/csr/Buildings";
import { ClockCounterClockwise } from "@phosphor-icons/react/dist/csr/ClockCounterClockwise";
import { X } from "@phosphor-icons/react/dist/csr/X";
import { PageBanner, SectionTitle, Reveal, Button } from "@/components/ui";
import { site } from "@/data/site";
import "./inspire.css";

// Inspire Zone newsletter archive (carried over verbatim from the old alagappa.org page)
const issues = [
  {
    title: "January 2026",
    month: "January, 2026",
    description: "The latest edition featuring alumni reflections, campus memories, and inspiring stories from the Alagappa family.",
    url: "https://track.alagappa.org/s/qfxk8z",
  },
  {
    title: "November 2025",
    month: "November, 2025",
    description: "A special collection of achievements, milestone updates, and heartfelt messages from alumni across generations.",
    url: "https://track.alagappa.org/s/rihpxt",
  },
  {
    title: "October 2025",
    month: "October, 2025",
    description: "Stories of impact, educational innovation, and the enduring spirit of giving that shapes the institution.",
    url: "https://alagappa.org/assets/home/inspire-zone/october-2025.pdf",
  },
  {
    title: "April 2025",
    month: "April, 2025",
    description: "Highlights from recent alumni engagement, institutional progress, and meaningful community connect initiatives.",
    url: "https://zcmp.in/9xeF?m=0",
  },
  {
    title: "December 2024",
    month: "December, 2024",
    description: "A rich edition celebrating the legacy of excellence and the journey of the Alagappa network.",
    url: "https://zcmp.in/5hhx?m=0",
  },
  {
    title: "May 2024",
    month: "May, 2024",
    description: "Updated insights, accomplishments, and alumni voices curated for the growing Inspire Zone archive.",
    url: "https://zcmp.in/JUHz?m=0",
  },
  {
    title: "April 2024",
    month: "April, 2024",
    description: "A warm and engaging issue that brings together stories, memories, and continued institutional pride.",
    url: "https://zcmp.in/cpxu?m=0",
  },
  {
    title: "March 2024",
    month: "March, 2024",
    description: "A compelling edition focused on alumni contributions, community spirit, and lasting inspiration.",
    url: "https://zcmp.in/PvD4?m=0",
  },
  {
    title: "January 2024 - Edition 2",
    month: "January, 2024",
    description: "The second issue of the year celebrating partnerships, achievements, and the strength of the alumni bond.",
    url: "https://zcmp.in/kkXI?m=0",
  },
  {
    title: "January 2024 - Edition 1",
    month: "January, 2024",
    description: "The first installment of the year, highlighting the evolving story of the Alagappa community.",
    url: "https://zcmp.in/Xtmq?m=0",
  },
].map((it, i, arr) => {
  const [monthName, year] = it.month.split(",").map((s) => s.trim());
  const edition = (it.title.match(/Edition\s*(\d+)/i) || [])[1];
  return {
    ...it,
    monthName,
    year,
    edition,
    no: arr.length - i, // issue number, oldest = 1
    isPdf: /\.pdf($|\?)/i.test(it.url),
  };
});

const features = [
  { icon: UsersThree, text: "Alumni journeys and personal achievements." },
  { icon: Buildings, text: "Institutional updates and landmark moments." },
  { icon: ClockCounterClockwise, text: "Reflections that connect the past, present, and future." },
];

const years = [...new Set(issues.map((i) => i.year))];

function Cover({ issue, large }) {
  return (
    <div className={`iz-cover tone-${issue.no % 4} ${large ? "iz-cover-lg" : ""}`} aria-hidden="true">
      <span className="iz-cover-mast">
        <span className="iz-cover-the">The</span> Inspire Zone
      </span>
      <span className="iz-cover-rule" />
      <span className="iz-cover-month">{issue.monthName}</span>
      <span className="iz-cover-year">{issue.year}</span>
      <span className="iz-cover-foot">
        <span>Alumni Newsletter</span>
        <span>{issue.edition ? `Edition ${issue.edition}` : `No. ${String(issue.no).padStart(2, "0")}`}</span>
      </span>
    </div>
  );
}

export default function InspireZone() {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("all");
  const latest = issues[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return issues.filter((issue) => {
      if (year !== "all" && issue.year !== year) return false;
      if (!q) return true;
      return `${issue.title} ${issue.month} ${issue.description}`.toLowerCase().includes(q);
    });
  }, [query, year]);

  const filtering = query.trim() || year !== "all";

  return (
    <>
      <PageBanner
        title="Inspire Zone"
        subtitle="A vibrant collection of alumni stories, institutional milestones, and meaningful updates that keep the spirit of the Alagappa family alive."
        image="/media/umayal-birthday/12-xl.webp"
      />

      {/* Featured (latest) issue */}
      <section className="section iz-featured">
        <div className="container">
          <div className="iz-feature-grid">
            <Reveal variant="from-left" className="iz-feature-media">
              <a href={latest.url} target="_blank" rel="noopener noreferrer" className="iz-cover-link" aria-label={`Read the latest issue, ${latest.title} (opens in a new tab)`}>
                <span className="iz-stack" aria-hidden="true" />
                <Cover issue={latest} large />
                <span className="badge badge-gold iz-latest-badge"><Sparkle size={14} weight="fill" /> Latest issue</span>
              </a>
            </Reveal>

            <Reveal variant="from-right" className="iz-feature-body">
              <SectionTitle
                sub="Alumni Newsletter"
                title={<>The <em>Inspire Zone</em></>}
              />
              <p className="iz-lead">
                A vibrant collection of alumni stories, institutional milestones, and meaningful updates that keep the spirit of the Alagappa family alive.
              </p>

              <div className="iz-latest">
                <span className="iz-kicker"><CalendarBlank size={16} weight="bold" /> {latest.month}</span>
                <h3>{latest.title} edition</h3>
                <p>{latest.description}</p>
              </div>

              <div className="iz-find">
                <p className="iz-find-title">What you’ll find — stories of impact and belonging</p>
                <ul>
                  {features.map(({ icon: Icon, text }) => (
                    <li key={text}>
                      <span className="iz-find-ic"><Icon size={20} weight="duotone" /></span>
                      {text}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="iz-actions">
                <Button href={latest.url} variant="gold">Read latest issue</Button>
                <a href="#archives" className="link-arrow">
                  <BookOpen size={18} weight="bold" /> Browse archives
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Archive */}
      <section id="archives" className="section bg-shade iz-archive">
        <div className="container">
          <div className="iz-archive-head">
            <Reveal>
              <SectionTitle
                sub="Archive"
                title={<>Newsletter <em>Editions</em></>}
                desc="Browse the full collection of Inspire Zone issues and explore the stories that continue to inspire the Alagappa community."
              />
            </Reveal>
            <Reveal className="iz-stat" delay={100}>
              <strong>{issues.length}</strong>
              <span>issues since {years[years.length - 1]}</span>
            </Reveal>
          </div>

          <Reveal className="iz-toolbar">
            <div className="iz-search">
              <label htmlFor="iz-search" className="sr-only">Search newsletter issues</label>
              <MagnifyingGlass size={18} weight="bold" aria-hidden="true" />
              <input
                id="iz-search"
                type="search"
                className="input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, month, or keyword"
              />
              {query && (
                <button type="button" className="iz-clear" onClick={() => setQuery("")} aria-label="Clear search">
                  <X size={14} weight="bold" />
                </button>
              )}
            </div>
            <div className="iz-years" role="group" aria-label="Filter by year">
              {["all", ...years].map((y) => (
                <button
                  key={y}
                  type="button"
                  className={`iz-year ${year === y ? "active" : ""}`}
                  aria-pressed={year === y}
                  onClick={() => setYear(y)}
                >
                  {y === "all" ? "All years" : y}
                </button>
              ))}
            </div>
          </Reveal>

          <p className="iz-result" aria-live="polite">
            {filtering
              ? `Showing ${filtered.length} result${filtered.length === 1 ? "" : "s"}${query.trim() ? ` for “${query.trim()}”` : ""}${year !== "all" ? ` in ${year}` : ""}.`
              : `Showing all ${issues.length} newsletter issues.`}
          </p>

          {filtered.length > 0 ? (
            <div className="grid grid-3 iz-grid">
              {filtered.map((issue, i) => (
                <Reveal key={issue.title} delay={(i % 3) * 90} className="iz-card-wrap">
                  <a href={issue.url} target="_blank" rel="noopener noreferrer" className="card iz-card">
                    <Cover issue={issue} />
                    <div className="iz-card-body">
                      <div className="iz-card-meta">
                        <span><CalendarBlank size={15} weight="bold" /> {issue.month}</span>
                        <span className="badge">
                          {issue.isPdf ? <FilePdf size={14} weight="fill" /> : <Globe size={14} weight="bold" />}
                          {issue.isPdf ? "PDF" : "Online"}
                        </span>
                      </div>
                      <h3>{issue.title}</h3>
                      <p>{issue.description}</p>
                      <span className="link-arrow">
                        Read now <ArrowUpRight size={16} weight="bold" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="iz-empty">
              <MagnifyingGlass size={34} weight="duotone" />
              <p>No newsletter issues match your search. Try a different keyword like “alumni”, “2024”, or “October”.</p>
              <button type="button" className="tab-btn" onClick={() => { setQuery(""); setYear("all"); }}>Reset filters</button>
            </div>
          )}
        </div>
      </section>

      {/* Stay connected */}
      <section className="section-sm iz-cta-wrap">
        <div className="container">
          <Reveal variant="zoom" className="iz-cta">
            <div>
              <span className="sec-sub">Stay in touch</span>
              <h2>Stay connected with the Alagappa family</h2>
              <p>Explore alumni updates, institutional milestones, and stories that continue to resonate across generations.</p>
            </div>
            <div className="iz-cta-actions">
              <Button href={site.newsletterForm} variant="gold">Subscribe</Button>
              <Button to="/" variant="outline">Back to home</Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
