import { useEffect, useId, useMemo, useRef, useState } from "react";
import { User } from "@phosphor-icons/react/dist/csr/User";
import { GraduationCap } from "@phosphor-icons/react/dist/csr/GraduationCap";
import { Briefcase } from "@phosphor-icons/react/dist/csr/Briefcase";
import { Medal } from "@phosphor-icons/react/dist/csr/Medal";
import { Books } from "@phosphor-icons/react/dist/csr/Books";
import { Handshake } from "@phosphor-icons/react/dist/csr/Handshake";
import { Lightbulb } from "@phosphor-icons/react/dist/csr/Lightbulb";
import { Flag } from "@phosphor-icons/react/dist/csr/Flag";
import { Gift } from "@phosphor-icons/react/dist/csr/Gift";
import { Play } from "@phosphor-icons/react/dist/csr/Play";
import { Pause } from "@phosphor-icons/react/dist/csr/Pause";
import { DownloadSimple } from "@phosphor-icons/react/dist/csr/DownloadSimple";
import { FileText } from "@phosphor-icons/react/dist/csr/FileText";
import { X } from "@phosphor-icons/react/dist/csr/X";
import { ArrowSquareOut } from "@phosphor-icons/react/dist/csr/ArrowSquareOut";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/csr/EnvelopeSimple";
import { EnvelopeOpen } from "@phosphor-icons/react/dist/csr/EnvelopeOpen";
import { MagnifyingGlass } from "@phosphor-icons/react/dist/csr/MagnifyingGlass";
import { Microphone } from "@phosphor-icons/react/dist/csr/Microphone";
import { Quotes } from "@phosphor-icons/react/dist/csr/Quotes";
import { CalendarBlank } from "@phosphor-icons/react/dist/csr/CalendarBlank";
import { MapPin } from "@phosphor-icons/react/dist/csr/MapPin";
import { CheckCircle } from "@phosphor-icons/react/dist/csr/CheckCircle";
import { IdentificationCard } from "@phosphor-icons/react/dist/csr/IdentificationCard";
import { UsersThree } from "@phosphor-icons/react/dist/csr/UsersThree";
import { ClockCounterClockwise } from "@phosphor-icons/react/dist/csr/ClockCounterClockwise";
import { Hourglass } from "@phosphor-icons/react/dist/csr/Hourglass";
import { ArrowRight } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { SealCheck } from "@phosphor-icons/react/dist/csr/SealCheck";
import { SpeakerHigh } from "@phosphor-icons/react/dist/csr/SpeakerHigh";
import { Crown } from "@phosphor-icons/react/dist/csr/Crown";
import { Button, SectionTitle, Reveal, Counter, Img, PageBanner, Tabs } from "@/components/ui";
import { useTab } from "@/hooks/useTab";
import {
  founderMeta, founderSections, audioSpeeches, writtenSpeeches, lettersBy, lettersTo,
  distinguishedPersonalities, historyTimeline, TAB_META, subNavItems, groupByCategory, CATEGORY_ORDER,
} from "@/data/founderData";
import "./founder.css";

const ICONS = { User, GraduationCap, Briefcase, Medal, Books, Handshake, Lightbulb, Flag, Gift };
const TAB_IDS = ["profile", "speeches", "correspondence", "leaders", "history"];
const TAB_ICONS = {
  profile: IdentificationCard,
  speeches: Microphone,
  correspondence: EnvelopeSimple,
  leaders: UsersThree,
  history: ClockCounterClockwise,
};

const isExternal = (src) => /^https?:/i.test(src || "");
const pad = (n) => String(n).padStart(2, "0");
const initials = (name) =>
  name.replace(/^(Mr|Mrs|Dr|Sir|Sri|Shri|Prof|Lady|Smt)\.?\s+/i, "").replace(/[^A-Za-z\s]/g, " ").trim().split(/\s+/).slice(-1)[0]?.charAt(0) || "?";

/* =========================================================
   Document viewer modal (transcripts & letters in an iframe)
   ========================================================= */
function DocModal({ doc, onClose }) {
  const closeRef = useRef(null);
  const boxRef = useRef(null);
  const closeFn = useRef(onClose);
  closeFn.current = onClose;
  const titleId = useId();

  useEffect(() => {
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); closeFn.current(); return; }
      if (e.key === "Tab" && boxRef.current) {
        // keep focus inside the dialog
        const f = boxRef.current.querySelectorAll("a[href], button, iframe");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, []);

  return (
    <div className="fd-modal" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={boxRef} className="fd-modal-box" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <header className="fd-modal-head">
          <span className="fd-modal-ic" aria-hidden="true">{doc.kind === "letter" ? <EnvelopeOpen size={22} weight="duotone" /> : <FileText size={22} weight="duotone" />}</span>
          <div className="fd-modal-titles">
            {doc.sub && <small>{doc.sub}</small>}
            <h3 id={titleId}>{doc.title}</h3>
          </div>
          <a className="fd-modal-btn fd-modal-open" href={doc.src} target="_blank" rel="noopener noreferrer" title="Open in new tab">
            <ArrowSquareOut size={18} weight="bold" /><span>New tab</span>
          </a>
          <button ref={closeRef} type="button" className="fd-modal-btn fd-modal-close" onClick={onClose} aria-label="Close (Esc)">
            <X size={20} weight="bold" />
          </button>
        </header>
        <div className="fd-modal-body">
          <iframe src={doc.src} title={doc.title} />
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   Custom audio player
   ========================================================= */
const fmt = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${pad(Math.floor(s % 60))}` : "--:--");

function AudioPlayer({ id, src, title }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(NaN);

  useEffect(() => {
    const onOther = (e) => { if (e.detail !== id) ref.current?.pause(); };
    window.addEventListener("fd-audio-play", onOther);
    const a = ref.current;
    return () => { window.removeEventListener("fd-audio-play", onOther); a?.pause(); };
  }, [id]);

  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) {
      window.dispatchEvent(new CustomEvent("fd-audio-play", { detail: id }));
      a.play().catch(() => {});
    } else a.pause();
  };

  const pct = dur > 0 ? (time / dur) * 100 : 0;

  return (
    <div className={`fd-player ${playing ? "is-playing" : ""}`}>
      <audio
        ref={ref}
        src={src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); setTime(0); }}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
        onDurationChange={(e) => setDur(e.currentTarget.duration)}
      />
      <button type="button" className="fd-play" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} ${title}`}>
        {playing ? <Pause size={22} weight="fill" /> : <Play size={22} weight="fill" />}
      </button>
      <div className="fd-track">
        <div className="fd-bars" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <i key={i} />)}</div>
        <input
          type="range"
          className="fd-range"
          min={0}
          max={dur > 0 ? dur : 0}
          step={0.1}
          value={time}
          style={{ "--p": `${pct}%` }}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (ref.current) ref.current.currentTime = v;
            setTime(v);
          }}
          aria-label={`Seek ${title}`}
          aria-valuetext={`${fmt(time)} of ${fmt(dur)}`}
          disabled={!(dur > 0)}
        />
        <div className="fd-time"><span>{fmt(time)}</span><span>{fmt(dur)}</span></div>
      </div>
      <a className="fd-dl" href={src} download title="Download audio" aria-label={`Download ${title}`}>
        <DownloadSimple size={18} weight="bold" />
      </a>
    </div>
  );
}

/* =========================================================
   Hero (founder intro)
   ========================================================= */
function FounderHero({ goTab }) {
  return (
    <section className="section fd-intro">
      <div className="container fd-intro-grid">
        <Reveal variant="from-left" className="fd-portrait-col">
          <div className="fd-arch">
            <span className="fd-arch-ring" aria-hidden="true" />
            <span className="fd-arch-dots" aria-hidden="true" />
            <div className="fd-arch-frame">
              <Img src={founderMeta.portrait} alt={`Portrait of ${founderMeta.name}`} eager />
            </div>
            <div className="fd-arch-sketch">
              <Img src={founderMeta.portraitAlt} alt={`Pencil sketch of ${founderMeta.name}`} fit="cover" />
            </div>
            <div className="fd-arch-badge">
              <Hourglass size={22} weight="duotone" />
              <div><strong>1909 – 1957</strong><span>A life of giving</span></div>
            </div>
          </div>
        </Reveal>

        <Reveal variant="from-right" className="fd-intro-text">
          <span className="sec-sub">The Founder</span>
          <span className="fd-honour"><Crown size={15} weight="fill" /> Padma Bhushan · 1957</span>
          <h2 className="fd-name">{founderMeta.name.replace("Padma Bhushan ", "")}</h2>
          <p className="fd-cred">{founderMeta.credentials}</p>
          <p className="fd-tagline">{founderMeta.tagline}</p>

          <ul className="fd-facts">
            <li>
              <span className="fd-fact-ic"><CalendarBlank size={20} weight="duotone" /></span>
              <div><small>Born</small><strong>{founderMeta.born}</strong></div>
            </li>
            <li>
              <span className="fd-fact-ic"><MapPin size={20} weight="duotone" /></span>
              <div><small>Birthplace</small><strong>{founderMeta.birthPlace}</strong></div>
            </li>
            <li>
              <span className="fd-fact-ic"><Hourglass size={20} weight="duotone" /></span>
              <div><small>Passed away</small><strong>{founderMeta.diedOn}</strong></div>
            </li>
          </ul>

          <div className="fd-stats">
            {founderMeta.highlights.map((h) => (
              <div className="fd-stat" key={h.label}>
                <strong aria-label={h.display}><Counter value={h.value} suffix={h.suffix} /></strong>
                <span className="fd-stat-label">{h.label}</span>
              </div>
            ))}
          </div>

          <div className="fd-intro-actions">
            <Button variant="primary" onClick={() => goTab("profile")}>Read His Story</Button>
            <button type="button" className="fd-listen" onClick={() => goTab("speeches")}>
              <span className="fd-listen-ic"><SpeakerHigh size={20} weight="fill" /></span>
              Hear his voice
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================
   Profile tab
   ========================================================= */
function SectionIcon({ name, size = 30 }) {
  const Icon = ICONS[name] || User;
  return <Icon size={size} weight="duotone" />;
}

function ProfileTab({ goTab }) {
  const compact = founderSections.filter(
    (s) => (s.type === "text" && !s.quote && s.content.length < 260) || (s.type === "list" && s.items.length <= 3)
  );
  const awards = founderSections.filter((s) => s.type === "awards");
  const lists = founderSections.filter((s) => s.type === "list" && s.items.length > 3);
  const stories = founderSections.filter((s) => s.type === "text" && !compact.includes(s));

  return (
    <div className="fd-profile">
      {/* Compact cards */}
      <div className="grid grid-3 fd-compact">
        {compact.map((s, i) => (
          <Reveal key={s.key} delay={i * 100} className="card fd-pcard">
            <span className="icon-box"><SectionIcon name={s.icon} /></span>
            <h3>{s.label}</h3>
            {s.type === "text" && <p>{s.content}</p>}
            {s.type === "list" && (
              <ul className="fd-checks">
                {s.items.map((it) => <li key={it}><CheckCircle size={18} weight="fill" />{it}</li>)}
              </ul>
            )}
          </Reveal>
        ))}
        <Reveal delay={compact.length * 100} className="fd-pcard fd-pcard-dark">
          <span className="icon-box"><Hourglass size={30} weight="duotone" /></span>
          <h3>1909 – 1957</h3>
          <p>Forty-eight years that transformed a scrub jungle at Karaikudi into a galaxy of institutions — and left a legacy still growing today.</p>
          <button type="button" className="link-arrow fd-link-light" onClick={() => goTab("history")}>
            View the timeline <ArrowRight size={16} weight="bold" />
          </button>
        </Reveal>
      </div>

      {/* Awards band */}
      {awards.map((s) => (
        <Reveal key={s.key} className="fd-awards">
          <div className="fd-awards-head">
            <span className="fd-awards-ic"><SectionIcon name={s.icon} size={34} /></span>
            <div>
              <span className="sec-sub">Recognition</span>
              <h3>{s.label}</h3>
            </div>
          </div>
          <div className="fd-awards-grid">
            {s.items.map((a, i) => {
              const [title, year] = a.badge.split(/\s+—\s+/);
              return (
                <div className="fd-award" key={a.badge} style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="fd-award-year">{year}</span>
                  <h4><SealCheck size={18} weight="fill" /> {title}</h4>
                  <p>{a.detail}</p>
                </div>
              );
            })}
          </div>
        </Reveal>
      ))}

      {/* Long lists: alternating feature rows */}
      <div className="fd-features">
        {lists.map((s, i) => (
          <div key={s.key} className={`fd-feature ${i % 2 ? "alt" : ""}`}>
            <Reveal variant={i % 2 ? "from-right" : "from-left"} className="fd-feature-media">
              <span className="fd-feature-num">{pad(founderSections.indexOf(s) + 1)}</span>
              <span className="fd-feature-ic"><SectionIcon name={s.icon} size={44} /></span>
              <h3>{s.label}</h3>
              <span className="fd-feature-count">{s.items.length} milestones</span>
            </Reveal>
            <Reveal variant={i % 2 ? "from-left" : "from-right"} className="fd-feature-body">
              {s.preamble && <p className="fd-preamble">{s.preamble}</p>}
              <ul className={`fd-checks ${s.items.length > 6 ? "two-col" : ""}`}>
                {s.items.map((it) => <li key={it}><CheckCircle size={18} weight="fill" />{it}</li>)}
              </ul>
            </Reveal>
          </div>
        ))}
      </div>

      {/* Stories with pull-quotes */}
      <div className="grid grid-3 fd-stories">
        {stories.map((s, i) => (
          <Reveal key={s.key} delay={i * 120} className="card fd-story">
            <div className="fd-story-head">
              <span className="icon-box"><SectionIcon name={s.icon} size={28} /></span>
              <h3>{s.label}</h3>
            </div>
            <p>{s.content}</p>
            {s.quote && (
              <blockquote className="fd-quote">
                <Quotes size={28} weight="fill" aria-hidden="true" />
                <p>{s.quote.text}</p>
                <cite>— {s.quote.by}</cite>
              </blockquote>
            )}
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   Speeches tab
   ========================================================= */
function SpeechesTab({ openDoc }) {
  return (
    <div className="fd-speeches">
      <Reveal className="fd-subhead">
        <span className="fd-subhead-ic"><Microphone size={24} weight="duotone" /></span>
        <div>
          <h3>Audio Speeches</h3>
          <p>Rare recordings of Dr. Alagappa Chettiar's addresses.</p>
        </div>
      </Reveal>
      <div className="grid grid-2">
        {audioSpeeches.map((s, i) => (
          <Reveal key={s.id} delay={(i % 2) * 120} className="card fd-audio">
            <div className="fd-audio-top">
              <span className="fd-audio-num">{pad(i + 1)}</span>
              <div>
                <span className="badge badge-gold"><CalendarBlank size={14} weight="bold" /> {s.date}</span>
                <h4>{s.title}</h4>
              </div>
            </div>
            <div className="fd-audio-body">
              <p>{s.description}</p>
              <AudioPlayer id={`a${s.id}`} src={s.audioSrc} title={s.title} />
              {s.transcriptSrc && (
                <button type="button" className="link-arrow fd-transcript-link" onClick={() => openDoc({ kind: "speech", title: s.title, sub: `Transcript · ${s.date}`, src: s.transcriptSrc })}>
                  <FileText size={18} weight="duotone" /> Read the transcript
                </button>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="fd-subhead fd-subhead-gap">
        <span className="fd-subhead-ic"><FileText size={24} weight="duotone" /></span>
        <div>
          <h3>Written Speeches</h3>
          <p>Transcripts of significant addresses.</p>
        </div>
      </Reveal>
      <div className="grid grid-3">
        {writtenSpeeches.map((s, i) => (
          <Reveal key={s.id} delay={(i % 3) * 100} className="card fd-written">
            <div className="fd-written-top">
              <span className="fd-written-num">{pad(i + 1)}</span>
              <span className="badge">{s.date}</span>
            </div>
            <h4>{s.title}</h4>
            <p>{s.description}</p>
            <Button
              variant="primary"
              size="sm"
              className="fd-written-btn"
              onClick={() => openDoc({ kind: "speech", title: s.title, sub: `Transcript · ${s.date}`, src: s.docSrc })}
            >
              Read Transcript
            </Button>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   Correspondence tab
   ========================================================= */
function Portrait({ src, name, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className={`fd-ph ${className}`} role="img" aria-label={`No portrait available for ${name}`}>
        <span>{initials(name)}</span>
      </div>
    );
  }
  return <SizedPortrait src={src} name={name} className={className} onError={() => setFailed(true)} />;
}

/* Historic portraits vary from 150px to 1000px+. Large ones fill the card;
   small ones are shown as a crisp round medallion at (or below) native size
   instead of being stretched and blurred. */
function SizedPortrait({ src, name, className, onError }) {
  const [state, setState] = useState("loading"); // loading | full | small
  const onLoad = (e) => {
    const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
    setState(Math.min(w, h) < 400 ? "small" : "full");
  };
  return (
    <div className={`fd-portrait is-${state}`}>
      {state === "full" && <span className="fd-portrait-bg" style={{ backgroundImage: `url("${src}")` }} aria-hidden="true" />}
      <img
        src={src}
        alt={`Portrait of ${name}`}
        loading="lazy"
        decoding="async"
        className={className}
        onLoad={onLoad}
        onError={onError}
      />
    </div>
  );
}

function LetterCard({ letter, dir, openDoc }) {
  const available = letter.hasScan && letter.letterSrc;
  const label = dir === "by" ? `Letter to ${letter.name}` : `Letter from ${letter.name}`;
  return (
    <article className={`card fd-letter ${available ? "" : "is-na"}`}>
      <div className="fd-letter-img">
        <Portrait src={letter.image} name={letter.name} />
        {letter.year && <span className="fd-year">{letter.year}</span>}
        <span className="fd-letter-dir">{dir === "by" ? <EnvelopeSimple size={14} weight="bold" /> : <EnvelopeOpen size={14} weight="bold" />}{dir === "by" ? "Written to" : "Received from"}</span>
      </div>
      <div className="fd-letter-body">
        <h4>{letter.name}</h4>
        {letter.role && <span className="fd-role">{letter.role}</span>}
        <p>{letter.summary}</p>
        {available ? (
          isExternal(letter.letterSrc) ? (
            <Button href={letter.letterSrc} variant="primary" size="sm" className="fd-letter-btn" aria-label={`${label} (opens in new tab)`}>Read Letter</Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              className="fd-letter-btn"
              aria-label={`Read ${label.toLowerCase()}`}
              onClick={() => openDoc({ kind: "letter", title: label, sub: [letter.role, letter.year].filter(Boolean).join(" · "), src: letter.letterSrc })}
            >
              Read Letter
            </Button>
          )
        ) : (
          <span className="fd-na">Letter not available</span>
        )}
      </div>
    </article>
  );
}

function CorrespondenceTab({ openDoc }) {
  const [dir, setDir] = useState("by");
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const source = dir === "by" ? lettersBy : lettersTo;

  const cats = useMemo(
    () => CATEGORY_ORDER.map((c) => ({ c, n: source.filter((l) => (l.category ?? "Others") === c).length })).filter((x) => x.n > 0),
    [source]
  );

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = source.filter(
      (l) =>
        (cat === "All" || (l.category ?? "Others") === cat) &&
        (!q || [l.name, l.role, l.summary, l.year].join(" ").toLowerCase().includes(q))
    );
    return groupByCategory(filtered);
  }, [source, query, cat]);

  const total = groups.reduce((n, g) => n + g.items.length, 0);

  const switchDir = (d) => { setDir(d); setCat("All"); };

  return (
    <div className="fd-corr">
      <Reveal className="fd-corr-bar">
        <div className="fd-seg" role="group" aria-label="Letter direction">
          <button type="button" className={dir === "by" ? "active" : ""} aria-pressed={dir === "by"} onClick={() => switchDir("by")}>
            <EnvelopeSimple size={18} weight="bold" />
            <span>Letters by Dr. Chettiar</span>
            <em>{lettersBy.length}</em>
          </button>
          <button type="button" className={dir === "to" ? "active" : ""} aria-pressed={dir === "to"} onClick={() => switchDir("to")}>
            <EnvelopeOpen size={18} weight="bold" />
            <span>Letters to Dr. Chettiar</span>
            <em>{lettersTo.length}</em>
          </button>
        </div>
        <label className="fd-search">
          <MagnifyingGlass size={18} weight="bold" aria-hidden="true" />
          <span className="sr-only">Search letters</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, role or year…"
          />
        </label>
      </Reveal>

      <p className="fd-corr-intro">
        {dir === "by"
          ? "Letters written by Dr. Alagappa Chettiar to prominent figures in Indian history."
          : "Letters received by Dr. Alagappa Chettiar from national leaders and eminent personalities."}
      </p>

      <div className="fd-chips" role="group" aria-label="Filter by category">
        <button type="button" className={cat === "All" ? "active" : ""} aria-pressed={cat === "All"} onClick={() => setCat("All")}>All <em>{source.length}</em></button>
        {cats.map(({ c, n }) => (
          <button type="button" key={c} className={cat === c ? "active" : ""} aria-pressed={cat === c} onClick={() => setCat(c)}>{c} <em>{n}</em></button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">{total} letters shown</p>

      {total === 0 ? (
        <div className="fd-empty">
          <MagnifyingGlass size={36} weight="duotone" />
          <p>No letters match “{query}”.</p>
          <button type="button" className="link-arrow" onClick={() => { setQuery(""); setCat("All"); }}>Clear filters <ArrowRight size={16} weight="bold" /></button>
        </div>
      ) : (
        groups.map((g) => (
          <section key={`${dir}-${g.category}`} className="fd-group" aria-label={g.category}>
            <div className="fd-group-head">
              <h3>{g.category}</h3>
              <span className="fd-group-line" aria-hidden="true" />
              <span className="fd-group-n">{g.items.length}</span>
            </div>
            <div className="fd-letter-grid">
              {g.items.map((l) => (
                <Reveal key={`${dir}-${l.id}`} className="fd-letter-wrap">
                  <LetterCard letter={l} dir={dir} openDoc={openDoc} />
                </Reveal>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}

/* =========================================================
   Leaders tab
   ========================================================= */
function LeadersTab() {
  return (
    <div className="fd-leaders">
      <Reveal as="p" className="fd-lead-intro">
        Dr. Alagappa Chettiar's vision and contributions to education brought him into close association with distinguished leaders in Indian history.
      </Reveal>
      <div className="grid grid-4">
        {distinguishedPersonalities.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 90} className="fd-leader">
            <div className="fd-leader-img">
              <Portrait src={p.image} name={p.name} />
              {p.year && <span className="fd-year">{p.year}</span>}
              <div className="fd-leader-over" aria-hidden="true"><Quotes size={30} weight="fill" /></div>
            </div>
            <div className="fd-leader-body">
              <h4>{p.name}</h4>
              <span className="fd-role">{p.role}</span>
              <p>{p.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   History tab
   ========================================================= */
function HistoryTab() {
  return (
    <div className="fd-history">
      <Reveal as="p" className="fd-lead-intro center">
        The Alagappa legacy spans over eight decades of service to education and nation-building.
      </Reveal>
      <ol className="fd-tl">
        {historyTimeline.map((e, i) => (
          <li key={`${e.year}-${i}`} className={`fd-tl-item ${i % 2 ? "right" : "left"}`}>
            <span className="fd-tl-dot" aria-hidden="true" />
            <Reveal variant={i % 2 ? "from-right" : "from-left"} className="fd-tl-card">
              <span className="fd-tl-year">{e.year}</span>
              <h4>{e.title}</h4>
              <p>{e.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* =========================================================
   Page
   ========================================================= */
export default function Founder() {
  const [tab, setTab] = useTab(TAB_IDS, "profile");
  const [doc, setDoc] = useState(null);
  const tabsRef = useRef(null);
  const meta = TAB_META[tab] ?? TAB_META.profile;

  const goTab = (t) => {
    setTab(t);
    requestAnimationFrame(() => tabsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const onTabChange = (t) => {
    setTab(t);
    const el = tabsRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const counts = {
    speeches: audioSpeeches.length + writtenSpeeches.length,
    correspondence: lettersBy.length + lettersTo.length,
    leaders: distinguishedPersonalities.length,
    history: historyTimeline.length,
  };
  const tabItems = subNavItems.map((s) => {
    const Icon = TAB_ICONS[s.tab];
    return { id: s.tab, label: s.label, icon: <Icon size={18} weight="duotone" />, count: counts[s.tab] };
  });

  return (
    <>
      <PageBanner
        title="Our Founder"
        subtitle="Padma Bhushan Dr. RM. Alagappa Chettiar — industrialist, patriot and the visionary philanthropist behind a galaxy of institutions."
        image="/media/campus/04.webp"
      />

      <FounderHero goTab={goTab} />

      <section className="section bg-shade fd-tabs-sec">
        <span className="fd-tabs-anchor" ref={tabsRef} aria-hidden="true" />
        <div className="container">
          <SectionTitle center sub="Life & Legacy" title={meta.heading} desc={meta.sub} />
          <Tabs items={tabItems} active={tab} onChange={onTabChange} />
          <div role="tabpanel" aria-label={meta.heading} key={tab} className="fd-panel">
            {tab === "profile" && <ProfileTab goTab={goTab} />}
            {tab === "speeches" && <SpeechesTab openDoc={setDoc} />}
            {tab === "correspondence" && <CorrespondenceTab openDoc={setDoc} />}
            {tab === "leaders" && <LeadersTab />}
            {tab === "history" && <HistoryTab />}
          </div>
        </div>
      </section>

      {doc && <DocModal doc={doc} onClose={() => setDoc(null)} />}
    </>
  );
}
