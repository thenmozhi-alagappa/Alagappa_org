import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CaretDown } from "@phosphor-icons/react/dist/csr/CaretDown";
import { List } from "@phosphor-icons/react/dist/csr/List";
import { X } from "@phosphor-icons/react/dist/csr/X";
import { Phone } from "@phosphor-icons/react/dist/csr/Phone";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/csr/EnvelopeSimple";
import { MapPin } from "@phosphor-icons/react/dist/csr/MapPin";
import { Clock } from "@phosphor-icons/react/dist/csr/Clock";
import { navigation, site } from "@/data/site";
import { Button, SocialRow } from "./ui";
import Logo from "./Logo";

function isActive(item, location) {
  if (item.href === "/") return location.pathname === "/";
  return location.pathname.startsWith(item.href);
}

export default function Header() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); setSub(null); }, [location.pathname, location.search]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-info">
            <a href={site.contact.phoneHref}><Phone size={16} weight="fill" /> {site.contact.phone}</a>
            <a href={`mailto:${site.contact.email}`}><EnvelopeSimple size={16} weight="fill" /> {site.contact.email}</a>
            <a href={site.contact.mapLink} target="_blank" rel="noopener noreferrer"><MapPin size={16} weight="fill" /> {site.contact.shortAddress}</a>
          </div>
          <div className="topbar-right">
            <div className="topbar-ticker" aria-hidden="true">
              <span className="topbar-ticker-track">
                {site.ticker.map((t, i) => (<span key={i}><b>●</b> {t}&nbsp;&nbsp;&nbsp;&nbsp;</span>))}
              </span>
            </div>
            <SocialRow size={14} />
          </div>
        </div>
      </div>

      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label={`${site.name} — home`}>
            <Logo />
          </Link>

          <nav className="nav" aria-label="Main">
            {navigation.map((item) => (
              <div className="nav-item" key={item.title}>
                {item.children ? (
                  <>
                    <Link to={item.href} className={`nav-link ${isActive(item, location) ? "active" : ""}`} aria-haspopup="true">
                      {item.title} <CaretDown size={12} weight="bold" className="caret" />
                    </Link>
                    <div className="dropdown" role="menu">
                      {item.children.map((c) => (
                        <Link key={c.title} to={c.href} role="menuitem">{c.title}</Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <NavLink to={item.href} end={item.href === "/"} className={({ isActive: a }) => `nav-link ${a ? "active" : ""}`}>
                    {item.title}
                  </NavLink>
                )}
              </div>
            ))}
          </nav>

          <div className="header-actions">
            <Button to="/donate" variant="primary" size="sm">Donate</Button>
            <Button href={site.admissionsForm} variant="gold" size="sm">Admissions</Button>
            <button className="burger" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
              <List size={24} weight="bold" />
            </button>
          </div>
        </div>
      </header>

      <div className={`drawer-backdrop ${open ? "open" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`drawer ${open ? "open" : ""}`} aria-hidden={!open} aria-label="Mobile menu">
        <div className="drawer-head">
          <Logo />
          <button className="drawer-close" onClick={() => setOpen(false)} aria-label="Close menu"><X size={20} weight="bold" /></button>
        </div>
        <nav className="drawer-nav">
          {navigation.map((item) =>
            item.children ? (
              <div key={item.title}>
                <button className={`drawer-link ${isActive(item, location) ? "active" : ""}`} onClick={() => setSub(sub === item.title ? null : item.title)} aria-expanded={sub === item.title}>
                  {item.title}
                  <CaretDown size={14} weight="bold" style={{ transition: "transform .3s", transform: sub === item.title ? "rotate(180deg)" : "none" }} />
                </button>
                {sub === item.title && (
                  <div className="drawer-sub">
                    <Link to={item.href}>Overview</Link>
                    {item.children.map((c) => <Link key={c.title} to={c.href}>{c.title}</Link>)}
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.title} to={item.href} className={`drawer-link ${isActive(item, location) ? "active" : ""}`}>{item.title}</Link>
            )
          )}
        </nav>
        <div style={{ padding: "20px 22px", display: "grid", gap: 12 }}>
          <Button href={site.admissionsForm} variant="gold" className="btn-block">Admissions</Button>
          <Button to="/donate" variant="primary" className="btn-block">Donate</Button>
        </div>
        <div className="drawer-foot">
          <h4>Get in touch</h4>
          <p><Phone size={16} weight="fill" /> <a href={site.contact.phoneHref}>{site.contact.phone}</a></p>
          <p><EnvelopeSimple size={16} weight="fill" /> <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
          <p><MapPin size={16} weight="fill" /> {site.contact.shortAddress}</p>
          <p><Clock size={16} weight="fill" /> {site.contact.hours}</p>
          <SocialRow />
        </div>
      </aside>
    </>
  );
}
