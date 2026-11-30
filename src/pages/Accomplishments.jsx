import { useCallback, useEffect, useRef, useState } from "react";
import { GraduationCap } from "@phosphor-icons/react/dist/csr/GraduationCap";
import { ClipboardText } from "@phosphor-icons/react/dist/csr/ClipboardText";
import { Trophy } from "@phosphor-icons/react/dist/csr/Trophy";
import { Crown } from "@phosphor-icons/react/dist/csr/Crown";
import { MapPin } from "@phosphor-icons/react/dist/csr/MapPin";
import { MagnifyingGlassPlus } from "@phosphor-icons/react/dist/csr/MagnifyingGlassPlus";
import { X } from "@phosphor-icons/react/dist/csr/X";
import { CaretLeft } from "@phosphor-icons/react/dist/csr/CaretLeft";
import { CaretRight } from "@phosphor-icons/react/dist/csr/CaretRight";
import { DownloadSimple } from "@phosphor-icons/react/dist/csr/DownloadSimple";
import { FilePdf } from "@phosphor-icons/react/dist/csr/FilePdf";
import { PencilSimpleLine } from "@phosphor-icons/react/dist/csr/PencilSimpleLine";
import { Buildings } from "@phosphor-icons/react/dist/csr/Buildings";
import { Phone } from "@phosphor-icons/react/dist/csr/Phone";
import { Button, SectionTitle, Reveal, Img, PageBanner, Tabs } from "@/components/ui";
import { useTab } from "@/hooks/useTab";
import { site } from "@/data/site";
import { toppersYear, toppersSchools, toppersByClass, highlights, admissionForms } from "@/data/toppers";
import "./accomplishments.css";

const RANKS = [
  { label: "School First", short: "1st", cls: "gold" },
  { label: "School Second", short: "2nd", cls: "silver" },
  { label: "School Third", short: "3rd", cls: "bronze" },
];

const initials = (name) =>
  name.replace(/[^A-Za-z ]/g, " ").split(" ").filter((w) => w.length > 1).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

/* ---------- Topper card ---------- */
function TopperCard({ student, rank }) {
  const [failed, setFailed] = useState(false);
  const [got, total] = student.score.split("/").map(Number);
  const pct = ((got / total) * 100).toFixed(1);
  const r = RANKS[rank];
  return (
    <article className={`card ac-topper ac-${r.cls}`}>
      <div className="ac-topper-photo">
        {failed ? (
          <span className="ac-topper-fallback" aria-hidden="true">{initials(student.name)}</span>
        ) : (
          <Img src={encodeURI(student.image)} alt={`${student.name}, ${r.label}`} onError={() => setFailed(true)} />
        )}
        <span className="ac-rank" aria-label={r.label}>
          <Crown size={14} weight="fill" aria-hidden="true" />
          <b>{rank + 1}</b>
        </span>
      </div>
      <div className="ac-topper-body">
        <h4>{student.name}</h4>
        <div className="ac-score">
          <strong>{got}</strong>
          <span>/ {total}</span>
        </div>
        <div className="ac-topper-foot">
          <span className="ac-place">{r.label}</span>
          <span className="ac-pct">{pct}%</span>
        </div>
      </div>
    </article>
  );
}

/* ---------- Lightbox ---------- */
function Lightbox({ items, index, onClose, onMove }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prevOverflow; };
  }, [onClose, onMove]);
  const item = items[index];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <img src={item.src} alt={item.title} onClick={(e) => e.stopPropagation()} />
      <button ref={closeRef} className="lightbox-btn lightbox-close" onClick={onClose} aria-label="Close">
        <X size={22} weight="bold" />
      </button>
      <button className="lightbox-btn lightbox-prev" onClick={(e) => { e.stopPropagation(); onMove(-1); }} aria-label="Previous image">
        <CaretLeft size={22} weight="bold" />
      </button>
      <button className="lightbox-btn lightbox-next" onClick={(e) => { e.stopPropagation(); onMove(1); }} aria-label="Next image">
        <CaretRight size={22} weight="bold" />
      </button>
      <div className="lightbox-cap">
        <strong>{item.title}</strong> — {item.text} <span className="ac-lb-count">{index + 1} / {items.length}</span>
      </div>
    </div>
  );
}

/* ---------- Academics ---------- */
function Academics() {
  const [cls, setCls] = useState("12th");
  const [school, setSchool] = useState("all");
  const [lb, setLb] = useState(null);
  const data = toppersByClass[cls];
  const schools = toppersSchools.filter((s) => school === "all" || s.id === school);

  const move = useCallback((d) => setLb((i) => (i + d + highlights.length) % highlights.length), []);
  const close = useCallback(() => setLb(null), []);

  return (
    <>
      <section className="section ac-section">
        <div className="container">
          <Reveal>
            <SectionTitle
              center
              sub={data.stage}
              title={<>School Wise Toppers <em>{toppersYear}</em></>}
              desc={data.description}
            />
          </Reveal>

          <Reveal className="ac-filters">
            <div className="ac-seg" role="group" aria-label="Class">
              {Object.entries(toppersByClass).map(([id, c]) => (
                <button key={id} type="button" aria-pressed={cls === id} className={cls === id ? "active" : ""} onClick={() => setCls(id)}>
                  <GraduationCap size={18} weight="duotone" aria-hidden="true" /> {c.label}
                </button>
              ))}
            </div>
            <div className="ac-chips" role="group" aria-label="Filter by school">
              <button type="button" aria-pressed={school === "all"} className={`ac-chip ${school === "all" ? "active" : ""}`} onClick={() => setSchool("all")}>
                All schools
              </button>
              {toppersSchools.map((s) => (
                <button key={s.id} type="button" aria-pressed={school === s.id} className={`ac-chip ${school === s.id ? "active" : ""}`} onClick={() => setSchool(s.id)}>
                  <img src={s.logo} alt="" /> {s.short}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="ac-schools" key={cls + school}>
            {schools.map((s) => (
              <Reveal key={s.id} className="ac-school">
                <header className="ac-school-head">
                  <span className="ac-school-logo"><img src={s.logo} alt="" /></span>
                  <div>
                    <h3>{s.name}</h3>
                    <span className="ac-school-loc"><MapPin size={14} weight="fill" aria-hidden="true" />{s.location} · {data.label} · {toppersYear}</span>
                  </div>
                  <Trophy className="ac-school-trophy" size={34} weight="duotone" aria-hidden="true" />
                </header>
                <div className="ac-topper-grid">
                  {data.schools[s.id].map((st, i) => (
                    <TopperCard key={st.name} student={st} rank={i} />
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-shade ac-highlights">
        <div className="container">
          <Reveal>
            <SectionTitle
              center
              sub="Highlights"
              title={<>Celebrating <em>Every Achievement</em></>}
              desc="Results, championships and competitions — moments of pride from across our schools."
            />
          </Reveal>
          <div className="ac-hl-grid">
            {highlights.map((h, i) => (
              <Reveal key={h.src} delay={(i % 3) * 100} className={`ac-hl ${h.w / h.h < 0.85 ? "tall" : h.w / h.h > 1.4 ? "wide" : ""}`}>
                <button type="button" className="ac-hl-btn" onClick={() => setLb(i)} aria-label={`View ${h.title}`}>
                  <Img src={h.thumb} alt={h.title} />
                  <span className="ac-hl-overlay">
                    <span className="badge badge-gold">{h.tag}</span>
                    <strong>{h.title}</strong>
                    <small>{h.text}</small>
                  </span>
                  <span className="ac-hl-zoom" aria-hidden="true"><MagnifyingGlassPlus size={20} weight="bold" /></span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {lb !== null && <Lightbox items={highlights} index={lb} onClose={close} onMove={move} />}
    </>
  );
}

/* ---------- Admissions ---------- */
const steps = [
  { icon: DownloadSimple, title: "Download", text: "Download the application form for the institution of your choice." },
  { icon: PencilSimpleLine, title: "Fill out", text: "Fill out the form completely with the student's details." },
  { icon: Buildings, title: "Submit", text: "Submit it at the respective institution's office." },
];

function Admissions() {
  return (
    <section className="section ac-section">
      <div className="container">
        <Reveal>
          <SectionTitle
            center
            sub="Apply Now"
            title={<>Admission <em>Forms</em></>}
            desc="Download application forms for any of our institutions. Fill out the form and submit it at the respective institution's office."
          />
        </Reveal>

        <div className="ac-steps">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 120} className="ac-step">
              <span className="ac-step-num">0{i + 1}</span>
              <span className="icon-box"><s.icon size={30} weight="duotone" aria-hidden="true" /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="ac-forms">
          {admissionForms.map((f, i) => (
            <Reveal key={f.formUrl} delay={i * 70} className="ac-form">
              <span className="ac-form-logo"><img src={f.logo} alt="" loading="lazy" /></span>
              <div className="ac-form-info">
                <h3>{f.name}</h3>
                <div className="ac-form-meta">
                  <span><MapPin size={14} weight="fill" aria-hidden="true" />{f.location}</span>
                  <span className="badge">{f.type}</span>
                </div>
              </div>
              <div className="ac-form-actions">
                <a href={f.formUrl} className="ac-form-view" target="_blank" rel="noopener noreferrer" aria-label={`View form: ${f.name}`}>
                  <FilePdf size={18} weight="duotone" aria-hidden="true" /> View
                </a>
                <a href={f.formUrl} download className="btn btn-primary btn-sm" aria-label={`Download form: ${f.name}`}>
                  <span>Download</span>
                  <span className="btn-icon" aria-hidden="true"><DownloadSimple size={13} weight="bold" /></span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="ac-apply">
          <div>
            <span className="sec-sub">Admissions 2026 – 27</span>
            <h3>Prefer to apply online?</h3>
            <p>Fill in our online admission form, or call the Alagappa Educational Trust office for guidance on choosing the right school.</p>
          </div>
          <div className="ac-apply-actions">
            <Button href={site.admissionsForm} variant="gold">Apply online</Button>
            <a href={site.contact.phoneHref} className="ac-apply-phone">
              <Phone size={16} weight="fill" aria-hidden="true" /> Call {site.contact.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Accomplishments() {
  const [tab, setTab] = useTab(["academics", "admissions"], "academics");
  const items = [
    { id: "academics", label: "Academics", icon: <GraduationCap size={18} weight="duotone" aria-hidden="true" /> },
    { id: "admissions", label: "Admissions", icon: <ClipboardText size={18} weight="duotone" aria-hidden="true" /> },
  ];
  const banner = tab === "admissions"
    ? { title: "Admissions", subtitle: "Download application forms for our institutions" }
    : { title: "Academic Excellence", subtitle: "Celebrating our top-performing students in the Secondary and Higher Secondary board examinations" };

  return (
    <>
      <PageBanner
        title={banner.title}
        subtitle={banner.subtitle}
        image={tab === "admissions" ? "/media/montessori/09-xl.webp" : "/media/umayal-birthday/14-xl.webp"}
        crumbs={[{ label: "Accomplishments", to: "/accomplishments" }]}
      />
      <div className="ac-tabbar">
        <div className="container">
          <Tabs items={items} active={tab} onChange={setTab} />
        </div>
      </div>
      {tab === "academics" ? <Academics /> : <Admissions />}
    </>
  );
}
