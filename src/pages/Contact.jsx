import { useState } from "react";
import { MapPin } from "@phosphor-icons/react/dist/csr/MapPin";
import { Phone } from "@phosphor-icons/react/dist/csr/Phone";
import { Envelope } from "@phosphor-icons/react/dist/csr/Envelope";
import { Clock } from "@phosphor-icons/react/dist/csr/Clock";
import { CheckCircle } from "@phosphor-icons/react/dist/csr/CheckCircle";
import { WarningCircle } from "@phosphor-icons/react/dist/csr/WarningCircle";
import { PaperPlaneTilt } from "@phosphor-icons/react/dist/csr/PaperPlaneTilt";
import { ArrowUpRight } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { BookOpen } from "@phosphor-icons/react/dist/csr/BookOpen";
import { GraduationCap } from "@phosphor-icons/react/dist/csr/GraduationCap";
import { Wrench } from "@phosphor-icons/react/dist/csr/Wrench";
import { Buildings } from "@phosphor-icons/react/dist/csr/Buildings";
import { MapTrifold } from "@phosphor-icons/react/dist/csr/MapTrifold";
import { SpinnerGap } from "@phosphor-icons/react/dist/csr/SpinnerGap";
import { PageBanner, SectionTitle, Reveal, Button, SocialRow } from "@/components/ui";
import { site } from "@/data/site";
import CampusMap from "@/components/CampusMap";
import "./contact.css";

const { contact } = site;

const mapSearch = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// Institution contact directory (carried over from the old alagappa.org Contact page).
// Where the old page reused one map pin for institutions in different cities, a map search is used instead.
const directory = [
  {
    id: "primary",
    title: "Primary",
    icon: BookOpen,
    institutions: [
      { name: "Alagappa Montessori", address: "Alagappapuram, Karaikudi – 630 003", phone: "04565-230395", email: "montessori@alagappa.org", mapUrl: "https://www.google.com/maps/place/Alagappa+Montessori+School/data=!4m2!3m1!1s0x0:0x7e549bc2b5c0b69c" },
      { name: "Alagappa Smart Start Play School and Daycare", address: "Karaikudi, Tamil Nadu", phone: "044 – 4997 1111", email: "smartstartplayschool@alagappa.org", mapUrl: "https://www.google.com/maps/place/Smart+start+play+school+%26+Daycare+Centre/@10.0806673,78.7932898,17z/data=!4m6!3m5!1s0x3b00676eea31f07d:0x879435a09cb69dea!8m2!3d10.0806673!4d78.7932898" },
      { name: "Umayal Play School", address: "No.90, Dr. Alagappa Road, Purasawalkam, Chennai – 600 084", phone: "044 – 26422008 / 26423545", email: "firdouse@alagappa.org", mapUrl: "https://www.google.com/maps?cid=16139538805760220198" },
    ],
  },
  {
    id: "secondary",
    title: "Secondary",
    icon: GraduationCap,
    institutions: [
      { name: "Alagappa Matric Hr. Sec. School (Karaikudi)", address: "Karaikudi, Tamil Nadu", phone: "04565-225527", email: "matrickkd@alagappa.org", mapUrl: mapSearch("Alagappa Matriculation Higher Secondary School Karaikudi"), mapUrl: "https://www.google.com/maps?cid=5661745654180683299" },
      { name: "Alagappa Matric Hr. Sec. School (Chennai)", address: "Purasawalkam, Chennai, Tamil Nadu", phone: "044 – 26422008 / 26423545", email: "alagappa.schools@gmail.com", mapUrl: "https://www.google.com/maps/place/Alagappa+Schools/@13.0827637,80.2552007,17z/data=!3m1!4b1!4m6!3m5!1s0x3a5265e00f53ebc1:0xdffb29086bf85c26!8m2!3d13.0827637!4d80.2552007!16s%2Fg%2F1td0lfjt" },
      { name: "Alagappa Girls Higher Secondary School", address: "Karaikudi, Tamil Nadu", phone: "+91 44 4997 1111", email: "girls@alagappa.org", mapUrl: mapSearch("Alagappa Girls Matriculation Higher Secondary School Karaikudi"), mapUrl: "https://www.google.com/maps/place/Alagappa+Girls+School/@10.0788778,78.7908775,17z/data=!4m6!3m5!1s0x3b0067c70ab126b5:0xb474792b5b9ec8c1!8m2!3d10.0788778!4d78.7908775" },
      { name: "Alagappa CBSE Academy (Karaikudi)", address: "Karaikudi, Tamil Nadu", phone: "044 – 4997 1111", email: "cbse@alagappa.org", mapUrl: mapSearch("Dr. Alagappa Academy CBSE Karaikudi"), mapUrl: "https://www.google.com/maps/place/Alagappa+Academy+-+CBSE+school/@10.0818566,78.789325,17z/data=!4m6!3m5!1s0x3b00677792f457f7:0x46555f90c8e463e7!8m2!3d10.0818566!4d78.789325" },
      { name: "Alagappa CBSE Academy (Chennai)", address: "Chennai, Tamil Nadu", phone: "044 – 26422008 / 26423545", email: "alagappa.schools@gmail.com", mapUrl: "https://www.google.com/maps/place/Alagappa+Schools/@13.0827637,80.2552007,17z/data=!3m1!4b1!4m6!3m5!1s0x3a5265e00f53ebc1:0xdffb29086bf85c26!8m2!3d13.0827637!4d80.2552007!16s%2Fg%2F1td0lfjt" },
    ],
  },
  {
    id: "professional",
    title: "Professional",
    icon: Wrench,
    institutions: [
      { name: "Dr. Umayal Ramanathan College for Women", address: "Karaikudi, Tamil Nadu", phone: "044 – 4997 1111", email: "womenscollege@alagappa.org", mapUrl: "https://www.google.com/maps/place/Dr.+Umayal+Ramanathan+College+for+Women,+Karaikudi/data=!4m2!3m1!1s0x0:0xd6c5097e589ceab1" },
      { name: "Alagappa College of Nursing", address: "Karaikudi, Tamil Nadu", phone: "044 – 4997 1111", email: "nursing@alagappa.org", mapUrl: "https://www.google.com/maps/place/Alagappa+College+of+Nursing/data=!4m2!3m1!1s0x0:0xe4e6ec9b27140f32" },
    ],
  },
  {
    id: "vocational",
    title: "Vocational",
    icon: Buildings,
    institutions: [
      { name: "Alagappa Performing Arts Academy", address: "Chennai & USA", phone: "73585 96403", email: "customersupport@alagappaarts.com", mapUrl: "https://www.google.com/maps?cid=16139538805760220198" },
      { name: "Alagappa Performing Arts Academy", address: "Karaikudi, Tamil Nadu", phone: "044 4997 1111", email: "performingarts@alagappa.org", mapUrl: "https://www.google.com/maps/place/Alagappa+College+of+Performing+Arts/data=!4m2!3m1!1s0x0:0x8c9305ce8cdb7aa9" },
    ],
  },
];

// "044 – 26422008 / 26423545" -> ["044 – 26422008", "26423545"] with tel: hrefs
function phoneLinks(phone) {
  const parts = phone.split("/").map((p) => p.trim());
  const area = (parts[0].match(/^(\+?\d+)\s*[–-]/) || [])[1];
  return parts.map((p, i) => {
    let digits = p.replace(/[^\d+]/g, "");
    if (i > 0 && area && digits.length <= 8) digits = area + digits;
    return { label: p, href: `tel:${digits}` };
  });
}

const subjects = ["General Enquiry", "Admissions", "Alumni & Inspire Zone", "Donations", "Careers", "Feedback"];

const empty = { firstName: "", lastName: "", email: "", phone: "", subject: "", message: "" };

function validate(v) {
  const e = {};
  if (!v.firstName.trim()) e.firstName = "Please enter your first name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.phone.trim()) {
    const digits = v.phone.replace(/\D/g, "");
    if (!/^[+\d\s()-]+$/.test(v.phone.trim()) || digits.length < 7 || digits.length > 15) e.phone = "Please enter a valid phone number.";
  }
  if (!v.subject) e.subject = "Please choose a subject.";
  if (v.message.trim().length < 10) e.message = "Please write a message of at least 10 characters.";
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [cat, setCat] = useState("all");

  const set = (field) => (e) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    if (touched[field]) setErrors(validate(next));
  };
  const blur = (field) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ firstName: true, lastName: true, email: true, phone: true, subject: true, message: true });
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`ct-${first}`)?.focus();
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    const name = `${values.firstName.trim()} ${values.lastName.trim()}`.trim();
    try {
      // Same payload as the old alagappa.org contact handler
      const fd = new FormData();
      fd.append("access_key", site.web3formsKey);
      fd.append("subject", `${values.subject} - From ${name}`);
      fd.append("from_name", name);
      fd.append("email", values.email.trim());
      fd.append("phone", values.phone.trim() || "");
      fd.append("message", values.message.trim());
      fd.append("to", contact.email);

      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: fd });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.success) throw new Error(result.message || "The message could not be sent.");
      setStatus("success");
      setValues(empty);
      setTouched({});
      setErrors({});
    } catch (err) {
      console.error("Web3Forms Error:", err);
      setErrorMsg(err.message);
      setStatus("error");
    }
  };

  const fieldProps = (field) => ({
    id: `ct-${field}`,
    name: field,
    value: values[field],
    onChange: set(field),
    onBlur: blur(field),
    "aria-invalid": touched[field] && errors[field] ? true : undefined,
    "aria-describedby": touched[field] && errors[field] ? `ct-${field}-err` : undefined,
  });
  const err = (field) =>
    touched[field] && errors[field] ? (
      <span className="ct-err" id={`ct-${field}-err`}><WarningCircle size={14} weight="fill" /> {errors[field]}</span>
    ) : null;

  const infoCards = [
    { icon: Phone, label: "Call us", value: contact.phone, href: contact.phoneHref, note: "Trust Office, Karaikudi" },
    { icon: Envelope, label: "Email us", value: contact.email, href: `mailto:${contact.email}`, note: "Write to us anytime" },
    { icon: MapPin, label: "Visit us", value: contact.address, href: contact.mapLink, note: "Get directions", external: true },
    { icon: Clock, label: "Office hours", value: contact.hours, note: "Sunday closed" },
  ];

  const groups = cat === "all" ? directory : directory.filter((g) => g.id === cat);
  const total = directory.reduce((n, g) => n + g.institutions.length, 0);

  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="We welcome your questions, comments, and interest in our institutions. Reach out to us through any of the channels below."
        image="/media/montessori/11-xl.webp"
      />

      {/* Info cards */}
      <section className="ct-info-wrap">
        <div className="container">
          <div className="grid grid-4 ct-info">
            {infoCards.map(({ icon: Icon, label, value, href, note, external }, i) => {
              const inner = (
                <>
                  <span className="icon-box"><Icon size={30} weight="duotone" /></span>
                  <span className="ct-info-label">{label}</span>
                  <span className="ct-info-value">{value}</span>
                  <span className="ct-info-note">
                    {note}
                    {external && <ArrowUpRight size={13} weight="bold" />}
                  </span>
                </>
              );
              return (
                <Reveal key={label} delay={i * 90} className="ct-info-item">
                  {href ? (
                    <a href={href} className="card ct-info-card" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>
                  ) : (
                    <div className="card ct-info-card">{inner}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + map */}
      <section className="section ct-main">
        <div className="container">
          <div className="ct-grid">
            <Reveal variant="from-left" className="ct-form-card">
              <SectionTitle
                sub="Get in touch"
                title={<>Send us a <em>Message</em></>}
                desc="Have a question about admissions, our institutions or the Alagappa trusts? Fill in the form and our team will get back to you."
              />

              {status === "success" ? (
                <div className="ct-success" role="status">
                  <span className="ct-success-ic"><CheckCircle size={44} weight="fill" /></span>
                  <h3>Message sent successfully!</h3>
                  <p>Thank you for reaching out. We'll get back to you soon.</p>
                  <button type="button" className="tab-btn" onClick={() => setStatus("idle")}>Send another message</button>
                </div>
              ) : (
                <form className="ct-form" onSubmit={handleSubmit} noValidate>
                  <div className="ct-row">
                    <div className="field">
                      <label htmlFor="ct-firstName">First name <span className="ct-req" aria-hidden="true">*</span></label>
                      <input className="input" type="text" autoComplete="given-name" required placeholder="Your first name" {...fieldProps("firstName")} />
                      {err("firstName")}
                    </div>
                    <div className="field">
                      <label htmlFor="ct-lastName">Last name</label>
                      <input className="input" type="text" autoComplete="family-name" placeholder="Your last name" {...fieldProps("lastName")} />
                    </div>
                  </div>
                  <div className="ct-row">
                    <div className="field">
                      <label htmlFor="ct-email">Email address <span className="ct-req" aria-hidden="true">*</span></label>
                      <input className="input" type="email" autoComplete="email" required placeholder="you@example.com" {...fieldProps("email")} />
                      {err("email")}
                    </div>
                    <div className="field">
                      <label htmlFor="ct-phone">Phone number</label>
                      <input className="input" type="tel" autoComplete="tel" placeholder="+91 98765 43210" {...fieldProps("phone")} />
                      {err("phone")}
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="ct-subject">Subject <span className="ct-req" aria-hidden="true">*</span></label>
                    <select className="select" required {...fieldProps("subject")}>
                      <option value="" disabled>Choose a subject</option>
                      {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {err("subject")}
                  </div>
                  <div className="field">
                    <label htmlFor="ct-message">Message <span className="ct-req" aria-hidden="true">*</span></label>
                    <textarea className="textarea" required rows={6} placeholder="How can we help you?" {...fieldProps("message")} />
                    {err("message")}
                  </div>

                  {status === "error" && (
                    <div className="ct-alert" role="alert">
                      <WarningCircle size={22} weight="fill" />
                      <div>
                        <strong>Failed to send message. Please try again.</strong>
                        <p>
                          {errorMsg && <>{errorMsg} </>}
                          You can also email us directly at <a href={`mailto:${contact.email}`}>{contact.email}</a>.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="ct-submit">
                    <button type="submit" className="btn btn-primary" disabled={status === "loading"} aria-busy={status === "loading"}>
                      <span>{status === "loading" ? "Sending…" : "Send message"}</span>
                      <span className="btn-icon" aria-hidden="true">
                        {status === "loading" ? <SpinnerGap size={14} weight="bold" className="ct-spin" /> : <PaperPlaneTilt size={14} weight="fill" />}
                      </span>
                    </button>
                    <small><span className="ct-req">*</span> Required fields</small>
                  </div>
                </form>
              )}
            </Reveal>

            <Reveal variant="from-right" className="ct-map-col">
              <div className="ct-map">
                <iframe
                  src={contact.mapEmbed}
                  title="Map showing the Alagappa Trust Office, Karaikudi"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="ct-map-card">
                <div className="ct-map-head">
                  <span className="ct-map-ic"><MapTrifold size={24} weight="duotone" /></span>
                  <div>
                    <h3>Alagappa Trust Office</h3>
                    <p>{contact.address}</p>
                  </div>
                </div>
                <div className="ct-map-actions">
                  <Button href={contact.mapLink} variant="gold" size="sm">Get directions</Button>
                  <div className="ct-social">
                    <span>Follow us</span>
                    <SocialRow size={15} />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Institution directory */}
      {/* Illustrated campus map */}
      <section className="section ct-campus-map">
        <div className="container">
          <Reveal>
            <SectionTitle center sub="Campus Map" title={<>Our Karaikudi <em>Campus</em></>} desc="Find each school, college and sports facility on the Alagappapuram campus. Tap a pin or a name for directions." />
          </Reveal>
          <Reveal variant="zoom"><CampusMap /></Reveal>
        </div>
      </section>

      <section className="section bg-shade ct-dir">
        <div className="container">
          <Reveal>
            <SectionTitle
              center
              sub="Our Institutions"
              title={<>Contact All Our <em>Institutions</em></>}
              desc="Find the contact details for any of our institutions. Use the map links to find them on Google Maps."
            />
          </Reveal>

          <Reveal>
            <div className="tabs" role="toolbar" aria-label="Filter institutions by category">
              {[{ id: "all", title: "All", count: total }, ...directory.map((g) => ({ id: g.id, title: g.title, count: g.institutions.length }))].map((t) => (
                <button key={t.id} type="button" aria-pressed={cat === t.id} className={`tab-btn ${cat === t.id ? "active" : ""}`} onClick={() => setCat(t.id)}>
                  {t.title}
                  <span className="count">{t.count}</span>
                </button>
              ))}
            </div>
          </Reveal>

          {groups.map((g) => {
            const Icon = g.icon;
            return (
              <div key={g.id} className="ct-group">
                <Reveal className="ct-group-head">
                  <span className="ct-group-ic"><Icon size={22} weight="duotone" /></span>
                  <h3>{g.title} Institutions</h3>
                  <span className="badge">{g.institutions.length} {g.institutions.length === 1 ? "Institution" : "Institutions"}</span>
                </Reveal>
                <div className="grid grid-3 ct-dir-grid">
                  {g.institutions.map((inst, i) => (
                    <Reveal key={inst.name + inst.address} delay={(i % 3) * 80} className="ct-dir-item">
                      <article className="card ct-dir-card">
                        <h4>{inst.name}</h4>
                        <ul>
                          <li><MapPin size={17} weight="duotone" /><span>{inst.address}</span></li>
                          <li>
                            <Phone size={17} weight="duotone" />
                            <span>
                              {phoneLinks(inst.phone).map((p, k) => (
                                <span key={p.href}>{k > 0 && " / "}<a href={p.href}>{p.label}</a></span>
                              ))}
                            </span>
                          </li>
                          <li><Envelope size={17} weight="duotone" /><a href={`mailto:${inst.email}`} className="ct-mail">{inst.email}</a></li>
                        </ul>
                        <a href={inst.mapUrl} target="_blank" rel="noopener noreferrer" className="link-arrow ct-dir-map">
                          View on map <ArrowUpRight size={15} weight="bold" />
                          <span className="sr-only"> for {inst.name} (opens in a new tab)</span>
                        </a>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
