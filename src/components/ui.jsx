import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { CaretRight } from "@phosphor-icons/react/dist/csr/CaretRight";
import { House } from "@phosphor-icons/react/dist/csr/House";
import { FacebookLogo } from "@phosphor-icons/react/dist/csr/FacebookLogo";
import { XLogo } from "@phosphor-icons/react/dist/csr/XLogo";
import { InstagramLogo } from "@phosphor-icons/react/dist/csr/InstagramLogo";
import { LinkedinLogo } from "@phosphor-icons/react/dist/csr/LinkedinLogo";
import { YoutubeLogo } from "@phosphor-icons/react/dist/csr/YoutubeLogo";
import { site } from "@/data/site";

/* Pill button with the rotating arrow chip (Univet rs-button) */
export function Button({ to, href, variant = "gold", size, children, icon = true, className = "", ...rest }) {
  const cls = `btn btn-${variant} ${size ? "btn-" + size : ""} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {icon && (
        <span className="btn-icon" aria-hidden="true">
          <ArrowUpRight size={14} weight="bold" />
        </span>
      )}
    </>
  );
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>;
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {inner}
      </a>
    );
  }
  return <button className={cls} {...rest}>{inner}</button>;
}

/* Section heading: small gold-ruled subtitle + serif title */
export function SectionTitle({ sub, title, desc, center, light, className = "", children }) {
  return (
    <div className={`sec-title ${center ? "center" : ""} ${light ? "light" : ""} ${className}`}>
      {sub && <span className="sec-sub">{sub}</span>}
      <h2 className="sec-heading">{title}</h2>
      {desc && <p className="sec-desc">{desc}</p>}
      {children}
    </div>
  );
}

/* Scroll-reveal wrapper using IntersectionObserver */
export function Reveal({ as: Tag = "div", variant = "", delay = 0, className = "", children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { setShown(true); return; }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`reveal ${variant} ${shown ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...(rest.style || {}) }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* Animated number counter */
export function Counter({ value, display, suffix = "", duration = 1800 }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const target = display ? parseInt(display, 10) : value;
      const tick = (t) => {
        const p = Math.min(1, (t - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setN(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick); else setDone(true);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value, display, duration]);
  const unit = display ? display.replace(/[0-9]/g, "") : "";
  return (
    <span ref={ref}>
      {display ? n + (done || n ? unit : "") : n.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/**
 * Image with shimmer placeholder + lazy load.
 *
 * fit="contain" (default): the WHOLE photo is always visible inside its frame
 *   (nothing is cropped). Any empty space around it is filled with a soft,
 *   blurred copy of the same photo so cards stay uniform.
 * fit="cover":   classic crop-to-fill (only for decorative/small insets).
 * fit="natural": plain <img>, sized by the image itself (gallery masonry, logos).
 */
export function Img({ src, alt = "", className = "", style, eager, fit = "contain", onLoad, ...rest }) {
  const [loaded, setLoaded] = useState(false);
  const handleLoad = (e) => { setLoaded(true); onLoad?.(e); };
  const img = (cls) => (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onLoad={handleLoad}
      className={cls}
      style={style}
      {...rest}
    />
  );
  if (fit !== "contain") return img(`${className} ${loaded ? "" : "img-shimmer"}`);
  return (
    <span className={`photo ${loaded ? "is-loaded" : "img-shimmer"}`}>
      <span className="photo-bg" style={{ backgroundImage: `url("${src}")` }} aria-hidden="true" />
      {img(`photo-img ${className}`)}
    </span>
  );
}

/* Inner page banner with breadcrumb */
export function PageBanner({ title, subtitle, image, crumbs = [] }) {
  return (
    <section className="page-banner" style={image ? { backgroundImage: `url(${image})` } : undefined}>
      <span className="shape-dots" aria-hidden="true" />
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <House size={15} weight="fill" /> Home
          </Link>
          {crumbs.map((c) => (
            <span key={c.label} style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
              <span className="sep"><CaretRight size={12} weight="bold" /></span>
              {c.to ? <Link to={c.to}>{c.label}</Link> : <span>{c.label}</span>}
            </span>
          ))}
          <span className="sep"><CaretRight size={12} weight="bold" /></span>
          <span>{title}</span>
        </nav>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}

const SOCIAL_ICONS = { facebook: FacebookLogo, x: XLogo, instagram: InstagramLogo, linkedin: LinkedinLogo, youtube: YoutubeLogo };
export function SocialRow({ size = 15, className = "" }) {
  return (
    <div className={`social-row ${className}`}>
      {site.socials.map((s) => {
        const Icon = SOCIAL_ICONS[s.key];
        return (
          <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
            <Icon size={size} weight="fill" />
          </a>
        );
      })}
    </div>
  );
}

/* Tabs synced to ?tab= query param */
export function Tabs({ items, active, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {items.map((t) => (
        <button
          key={t.id}
          role="tab"
          aria-selected={active === t.id}
          className={`tab-btn ${active === t.id ? "active" : ""}`}
          onClick={() => onChange(t.id)}
        >
          {t.icon}
          {t.label}
          {t.count != null && <span className="count">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}
