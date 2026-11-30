import { useEffect, useRef, useState } from "react";
import { Baby } from "@phosphor-icons/react/dist/csr/Baby";
import { Student } from "@phosphor-icons/react/dist/csr/Student";
import { Stethoscope } from "@phosphor-icons/react/dist/csr/Stethoscope";
import { MaskHappy } from "@phosphor-icons/react/dist/csr/MaskHappy";
import { MapPin } from "@phosphor-icons/react/dist/csr/MapPin";
import { Phone } from "@phosphor-icons/react/dist/csr/Phone";
import { Envelope } from "@phosphor-icons/react/dist/csr/Envelope";
import { Globe } from "@phosphor-icons/react/dist/csr/Globe";
import { FilePdf } from "@phosphor-icons/react/dist/csr/FilePdf";
import { MapTrifold } from "@phosphor-icons/react/dist/csr/MapTrifold";
import { Certificate } from "@phosphor-icons/react/dist/csr/Certificate";
import { Buildings } from "@phosphor-icons/react/dist/csr/Buildings";
import { CaretDown } from "@phosphor-icons/react/dist/csr/CaretDown";
import { Bank } from "@phosphor-icons/react/dist/csr/Bank";
import { Button, SectionTitle, Reveal, Img, PageBanner, Tabs } from "@/components/ui";
import { useTab } from "@/hooks/useTab";
import { govInstitutions } from "@/data/site";
import { institutionsByGroup, tabMeta, govIntro } from "@/data/institutions";
import "./institutions.css";

const TAB_IDS = ["primary", "secondary", "professional", "vocational"];
const TAB_ICONS = { primary: Baby, secondary: Student, professional: Stethoscope, vocational: MaskHappy };

const telHref = (p) => "tel:" + p.split("/")[0].replace(/[^\d+]/g, "");

function InstitutionCard({ inst }) {
  const [open, setOpen] = useState(false);
  const long = (inst.description || "").length > 320;
  const forms = inst.forms || (inst.form ? [{ label: "Admission form", href: inst.form }] : []);

  return (
    <article className="card in-card">
      <div className="in-card-top">
        <div className="card-img in-card-img">
          <Img src={inst.cover} alt={`${inst.name}, ${inst.city}`} />
        </div>
        {inst.founded && <span className="badge badge-gold in-est">Est. {inst.founded}</span>}
        <span className="in-logo">
          <img src={inst.logo} alt="" loading="lazy" decoding="async" />
        </span>
      </div>

      <div className="card-body in-card-body">
        {inst.tag && <span className="in-tag">{inst.tag}</span>}
        <h3 className="in-name">{inst.name}</h3>
        <div className="in-meta">
          <span><MapPin size={16} weight="fill" aria-hidden="true" />{inst.city}</span>
          {inst.affiliation && <span><Certificate size={16} weight="fill" aria-hidden="true" />{inst.affiliation}</span>}
        </div>

        {inst.description && (
          <>
            <p className={`in-desc ${long && !open ? "clamped" : ""}`}>{inst.description}</p>
            {long && (
              <button type="button" className="in-more" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
                {open ? "Show less" : "Read more"}
                <CaretDown size={14} weight="bold" style={{ transform: open ? "rotate(180deg)" : "none" }} aria-hidden="true" />
              </button>
            )}
          </>
        )}

        <ul className="in-contact">
          {inst.address && (
            <li><MapPin size={17} aria-hidden="true" /><span>{inst.address}</span></li>
          )}
          {inst.phone && (
            <li><Phone size={17} aria-hidden="true" /><a href={telHref(inst.phone)}>{inst.phone}</a></li>
          )}
          {inst.email && (
            <li><Envelope size={17} aria-hidden="true" /><a href={`mailto:${inst.email}`}>{inst.email}</a></li>
          )}
          {inst.extraContacts?.map((c) => (
            <li key={c.label}>
              <Buildings size={17} aria-hidden="true" />
              <span>
                <strong>{c.label}:</strong> <a href={telHref(c.phone)}>{c.phone}</a> · <a href={`mailto:${c.email}`}>{c.email}</a>
              </span>
            </li>
          ))}
        </ul>

        <div className="in-actions">
          {inst.website && (
            <Button href={inst.website} variant="primary" size="sm">
              Visit website
            </Button>
          )}
          {forms.map((f) => (
            <a key={f.href} href={f.href} className="in-chip" target="_blank" rel="noopener noreferrer">
              <FilePdf size={17} weight="duotone" aria-hidden="true" /> {f.label}
            </a>
          ))}
          {inst.map && (
            <a href={inst.map} className="in-chip" target="_blank" rel="noopener noreferrer">
              <MapTrifold size={17} weight="duotone" aria-hidden="true" /> Directions
            </a>
          )}
          {!inst.website && (
            <a href={`mailto:${inst.email}`} className="in-chip">
              <Envelope size={17} weight="duotone" aria-hidden="true" /> Enquire
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Institutions() {
  const [tab, setTab] = useTab(TAB_IDS, "primary");
  const group = institutionsByGroup.find((g) => g.id === tab);
  const meta = tabMeta[tab];
  const tabsWrap = useRef(null);

  // On narrow screens the pill tabs scroll horizontally — keep the active one in view.
  useEffect(() => {
    const bar = tabsWrap.current?.querySelector(".tabs");
    const active = bar?.querySelector(".tab-btn.active");
    if (bar && active && bar.scrollWidth > bar.clientWidth) {
      const a = active.getBoundingClientRect();
      const b = bar.getBoundingClientRect();
      bar.scrollTo({ left: bar.scrollLeft + (a.left - b.left) - (bar.clientWidth - a.width) / 2, behavior: "smooth" });
    }
  }, [tab]);

  const tabItems = institutionsByGroup.map((g) => {
    const Icon = TAB_ICONS[g.id];
    return { id: g.id, label: g.label, count: g.items.length, icon: <Icon size={18} weight="duotone" aria-hidden="true" /> };
  });

  return (
    <>
      <PageBanner
        title="Our Institutions"
        subtitle="From primary schools to a full-fledged university — the Alagappa Group's educational ecosystem spans every stage of learning."
        image="/media/cbse-kkd/03-xl.webp"
      />

      <section className="section in-section">
        <div className="container">
          <Reveal>
            <SectionTitle
              center
              sub="Our Institutions"
              title={<>A Galaxy of <em>Educational Institutions</em></>}
              desc="Dr. RM. Alagappa Chettiar's vision — converting 1,000 acres into a centre of learning — continues to grow, now serving over 8,000 students across every level of education."
            />
          </Reveal>

          <Reveal>
            <div ref={tabsWrap}>
              <Tabs items={tabItems} active={tab} onChange={setTab} />
            </div>
          </Reveal>

          <div role="tabpanel" aria-label={meta.heading}>
            <Reveal className="in-group-head" key={`head-${tab}`}>
              <h2>{meta.heading}</h2>
              <p>{meta.sub}</p>
            </Reveal>

            <div className="grid grid-2 in-grid" key={tab}>
              {group.items.map((inst, i) => (
                <Reveal key={inst.name + inst.city} delay={(i % 2) * 120}>
                  <InstitutionCard inst={inst} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-tint in-gov">
        <div className="container">
          <div className="in-gov-intro">
            <Reveal variant="from-left">
              <SectionTitle
                sub="Gifted to the State"
                title={<>Managed by the State Government <em>of Tamil Nadu</em></>}
              />
            </Reveal>
            <Reveal variant="from-right" className="in-gov-text">
              <span className="icon-box in-gov-icon" aria-hidden="true"><Bank size={32} weight="duotone" /></span>
              {govIntro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </Reveal>
          </div>

          <div className="in-gov-grid">
            {govInstitutions.map((g, i) => (
              <Reveal key={g.name} delay={i * 90} className="in-gov-card">
                <span className="in-gov-logo">
                  <Img src={g.logo} alt="" fit="natural" />
                </span>
                <h3>{g.name}</h3>
                <span className="in-gov-city"><MapPin size={14} weight="fill" aria-hidden="true" />{g.city}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <Reveal className="in-cta">
            <div>
              <h3>Looking for the right school for your child?</h3>
              <p>Download application forms for our schools or get in touch with the Alagappa Educational Trust office.</p>
            </div>
            <div className="in-cta-actions">
              <Button to="/accomplishments?tab=admissions" variant="gold">Admission forms</Button>
              <Button to="/contact" variant="outline">Contact us</Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
