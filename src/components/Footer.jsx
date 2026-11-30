import { useState } from "react";
import { Link } from "react-router-dom";
import { CaretRight } from "@phosphor-icons/react/dist/csr/CaretRight";
import { Phone } from "@phosphor-icons/react/dist/csr/Phone";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/csr/EnvelopeSimple";
import { MapPin } from "@phosphor-icons/react/dist/csr/MapPin";
import { PaperPlaneTilt } from "@phosphor-icons/react/dist/csr/PaperPlaneTilt";
import { site, institutionGroups } from "@/data/site";
import { Button, SocialRow } from "./ui";
import Logo from "./Logo";

const explore = [
  { title: "About Us", to: "/about" },
  { title: "Our Founder", to: "/founder" },
  { title: "Institutions", to: "/institutions" },
  { title: "Accomplishments", to: "/accomplishments" },
  { title: "Gallery", to: "/gallery" },
  { title: "Inspire Zone", to: "/inspire-zone" },
  { title: "Contact", to: "/contact" },
  { title: "Donate", to: "/donate" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const subscribe = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) { setStatus("Please enter a valid email address."); return; }
    setStatus("Subscribing…");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: site.web3formsKey, subject: "Newsletter subscription — alagappa.org", email }),
      });
      const data = await res.json();
      setStatus(data.success ? "Thank you! You are now subscribed." : "Something went wrong. Please try again.");
      if (data.success) setEmail("");
    } catch {
      setStatus("Network error. Please try again.");
    }
  };

  const schools = institutionGroups.flatMap((g) => g.items).slice(0, 7);

  return (
    <footer className="footer">
      <div className="container footer-cta-wrap">
        <div className="footer-cta">
          <div style={{ position: "relative", zIndex: 1 }}>
            <h3>Admissions open for 2026 – 27</h3>
            <p>Join a legacy of excellence across 18+ Alagappa institutions.</p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", position: "relative", zIndex: 1 }}>
            <Button href={site.admissionsForm} variant="primary">Apply Now</Button>
            <Button to="/contact" variant="white">Contact Us</Button>
          </div>
        </div>
      </div>

      <div className="container footer-main">
        <div>
          <Link to="/" className="footer-logo" aria-label={site.name}><Logo /></Link>
          <p>{site.intro}</p>
          <SocialRow />
        </div>
        <div>
          <h4>Explore</h4>
          <ul className="footer-links">
            {explore.map((l) => (
              <li key={l.to}><Link to={l.to}><CaretRight size={12} weight="bold" />{l.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Our Schools</h4>
          <ul className="footer-links">
            {schools.map((s) => (
              <li key={s.name + s.city}><Link to="/institutions"><CaretRight size={12} weight="bold" />{s.name}{s.city === "Chennai" ? ", Chennai" : ""}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="footer-contact">
            <li><span className="ic"><Phone size={18} weight="fill" /></span><div><small>Call us</small><a href={site.contact.phoneHref}>{site.contact.phone}</a></div></li>
            <li><span className="ic"><EnvelopeSimple size={18} weight="fill" /></span><div><small>Email us</small><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></div></li>
            <li><span className="ic"><MapPin size={18} weight="fill" /></span><div><small>Visit us</small><a href={site.contact.mapLink} target="_blank" rel="noopener noreferrer">{site.contact.address}</a></div></li>
          </ul>
          <form className="newsletter" onSubmit={subscribe} aria-label="Newsletter">
            <label htmlFor="nl-email" className="sr-only">Email address</label>
            <input id="nl-email" type="email" placeholder="Subscribe to our newsletter" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button type="submit" aria-label="Subscribe"><PaperPlaneTilt size={18} weight="fill" /></button>
          </form>
          {status && <div className="newsletter-msg" role="status">{status}</div>}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span>Founded by {site.founder}</span>
        </div>
      </div>
    </footer>
  );
}
