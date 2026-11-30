import { useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { Baby } from "@phosphor-icons/react/dist/csr/Baby";
import { Student } from "@phosphor-icons/react/dist/csr/Student";
import { Stethoscope } from "@phosphor-icons/react/dist/csr/Stethoscope";
import { MaskHappy } from "@phosphor-icons/react/dist/csr/MaskHappy";
import { CheckCircle } from "@phosphor-icons/react/dist/csr/CheckCircle";
import { ArrowRight } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { ArrowLeft } from "@phosphor-icons/react/dist/csr/ArrowLeft";
import { ArrowUpRight } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { FilePdf } from "@phosphor-icons/react/dist/csr/FilePdf";
import { Quotes } from "@phosphor-icons/react/dist/csr/Quotes";
import { Newspaper } from "@phosphor-icons/react/dist/csr/Newspaper";
import { Sparkle } from "@phosphor-icons/react/dist/csr/Sparkle";
import { Waves } from "@phosphor-icons/react/dist/csr/Waves";
import { MapPin } from "@phosphor-icons/react/dist/csr/MapPin";
import { Buildings } from "@phosphor-icons/react/dist/csr/Buildings";
import { Medal } from "@phosphor-icons/react/dist/csr/Medal";
import { Trophy } from "@phosphor-icons/react/dist/csr/Trophy";
import { GraduationCap } from "@phosphor-icons/react/dist/csr/GraduationCap";
import { CalendarBlank } from "@phosphor-icons/react/dist/csr/CalendarBlank";
import { Tag } from "@phosphor-icons/react/dist/csr/Tag";
import { Button, SectionTitle, Reveal, Counter, Img } from "@/components/ui";
import { site, stats, institutionGroups, quickLinks } from "@/data/site";
import CampusMap, { CampusTourModal } from "@/components/CampusMap";
import { Play as PlayIcon } from "@phosphor-icons/react/dist/csr/Play";
import "./home.css";

const heroSlides = [
  {
    image: "/media/campus/03-xl.webp",
    focus: "center 8%",
    sub: "Welcome to Alagappa",
    title: <>Inspiring the <em>Next Generation</em> Since the 1940s</>,
    text: "A galaxy of schools, colleges and academies founded by Padma Bhushan Dr. RM. Alagappa Chettiar — across Karaikudi and Chennai.",
  },
  {
    image: "/media/montessori/10-xl.webp",
    focus: "center 30%",
    sub: "Excellence in Education",
    title: <>Nurturing <em>Every Young Mind</em> to Lead</>,
    text: "From Montessori classrooms to professional colleges, every Alagappa student is enabled to realise their full potential.",
  },
  {
    image: "/media/nursing/08-xl.webp",
    focus: "center 42%",
    sub: "Karaikudi & Chennai",
    title: <>18+ Institutions. <em>One Proud Legacy.</em></>,
    text: "More than 30 lakh students have graduated from Alagappa institutions since inception.",
  },
  {
    image: "/media/montessori/09-xl.webp",
    focus: "center 58%",
    sub: "Admissions 2026 – 27",
    title: <>Begin Your Journey <em>With Alagappa</em></>,
    text: "Applications are now open across our primary and secondary schools. Find the right school for your child.",
  },
];

const groupMeta = {
  primary: { icon: Baby, desc: "Montessori, play school and basic education that make early learning joyful." },
  secondary: { icon: Student, desc: "Matriculation and CBSE schools building strong academic foundations." },
  professional: { icon: Stethoscope, desc: "Women's education and nursing programs that open professional careers." },
  vocational: { icon: MaskHappy, desc: "Classical performing arts training that turns talent into skill." },
};

const quickIcons = { Newspaper, Sparkle, Waves };

const notices = [
  { title: "Alagappa Matric Hr. Sec. School — LKG to Std X", file: "/forms/AMHSS-LKG-to-X.pdf", tag: "Application" },
  { title: "Alagappa Matric Hr. Sec. School — Std XI & XII", file: "/forms/AMHSS-XI-to-XII.pdf", tag: "Application" },
  { title: "Alagappa Girls Matric Hr. Sec. School", file: "/forms/Girls-School.pdf", tag: "Application" },
  { title: "Alagappa Montessori School", file: "/forms/Montessori.pdf", tag: "Application" },
  { title: "Alagappa Smart Start Play School", file: "/forms/Smart-Start.pdf", tag: "Application" },
];

const campusLife = [
  { title: "Performing Arts", image: "/media/apaa/01.webp", to: "/gallery" },
  { title: "Sports & Wellness", image: "/media/chennai-school/12.webp", to: "/gallery" },
  { title: "Moments of Success", image: "/media/girls-school/09.webp", to: "/accomplishments" },
  { title: "Celebrations", image: "/media/umayal-birthday/14.webp", to: "/gallery" },
];

const leaders = [
  { name: "Padma Bhushan Dr. RM. Alagappa Chettiar", role: "Founder", image: "/media/founders/06.webp", to: "/founder" },
  { name: "Dr. Ramanathan Vairavan", role: "Chairman / Secretary", image: "/media/founders/02.webp", to: "/about?tab=management" },
  { name: "Late Dr. Mrs. Umayal Ramanathan", role: "Former Secretary, Alagappa Educational Trust", image: "/media/founders/09.webp", to: "/about?tab=management" },
];

const news = [
  {
    title: "Dr. Umayal Ramanathan Birthday Celebrations 2025",
    category: "Event",
    image: "/media/umayal-birthday/02.webp",
    text: "Students, staff and alumni came together to honour the life and legacy of Dr. Mrs. Umayal Ramanathan with awards and cultural performances.",
    to: "/gallery",
  },
  {
    title: "Classical Dance at the Performing Arts Academy",
    category: "Performing Arts",
    image: "/media/apaa/02.webp",
    text: "Students of the Alagappa Performing Arts Academy presented Bharatanatyam recitals, keeping the classical arts of Tamil Nadu alive.",
    to: "/gallery",
  },
  {
    title: "Lamp Lighting Ceremony at the College of Nursing",
    category: "Campus",
    image: "/media/nursing/09.webp",
    text: "Nursing students took their oath of service at the traditional lamp lighting ceremony at Alagappa College of Nursing.",
    to: "/gallery",
  },
  {
    title: "Dr. Ramanathan Vairavan Honoured with Lifetime Achievement Award by ATEA, USA",
    category: "Press Release",
    date: "September 23, 2023",
    image: "/media/founders/02.webp",
    text: "The American Tamil Entrepreneurs Association recognised our Chairman for his contributions to education, arts and philanthropy.",
    to: "/about?tab=press",
  },
];

function Hero() {
  const [tour, setTour] = useState(false);
  return (
    <section className="hero">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination, Navigation]}
        effect="fade"
        speed={1200}
        loop
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true, el: ".hero-dots" }}
        navigation={{ prevEl: ".hero-prev", nextEl: ".hero-next" }}
        className="hero-swiper"
      >
        {heroSlides.map((s, i) => (
          <SwiperSlide key={i}>
            <div className="hero-slide">
              <div className="hero-bg" style={{ backgroundImage: `url(${s.image})` }} />
              <img className="hero-photo" src={s.image} alt="" style={{ "--focus": s.focus }} decoding="async" />
              <div className="hero-overlay" />
              <div className="container hero-content">
                <span className="hero-sub"><img src="/brand/mark.svg" alt="" /> {s.sub}</span>
                <h1 className="hero-title">{s.title}</h1>
                <p className="hero-text">{s.text}</p>
                <div className="hero-actions">
                  <Button to="/institutions" variant="gold">Explore Institutions</Button>
                  <Button to="/founder" variant="outline">Our Founder</Button>
                  <button className="hero-tour" onClick={() => setTour(true)}>
                    <span className="hero-tour-ring"><PlayIcon size={18} weight="fill" /></span>
                    Campus Tour
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="hero-controls container">
        <div className="hero-dots" />
        <div className="hero-arrows">
          <button className="hero-prev" aria-label="Previous slide"><ArrowLeft size={20} weight="bold" /></button>
          <button className="hero-next" aria-label="Next slide"><ArrowRight size={20} weight="bold" /></button>
        </div>
      </div>
      <CampusTourModal open={tour} onClose={() => setTour(false)} />
    </section>
  );
}

function QuickLinks() {
  return (
    <section className="quick-links">
      <div className="container">
        <div className="quick-grid">
          {quickLinks.map((q, i) => {
            const Icon = quickIcons[q.icon];
            const body = (
              <>
                <span className="quick-icon"><Icon size={30} weight="duotone" /></span>
                <span className="quick-text">
                  <strong>{q.title}</strong>
                  <small>{q.text}</small>
                </span>
                <span className="quick-arrow"><ArrowUpRight size={18} weight="bold" /></span>
              </>
            );
            return (
              <Reveal key={q.title} delay={i * 120} className="quick-item-wrap">
                {q.internal ? (
                  <Link to={q.href} className="quick-item">{body}</Link>
                ) : (
                  <a href={q.href} target="_blank" rel="noopener noreferrer" className="quick-item">{body}</a>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Programs() {
  return (
    <section className="section programs">
      <div className="container">
        <Reveal>
          <SectionTitle center sub="Programs & Study" title={<>Our <em>Institutions</em></>} desc="Spanning primary to professional education across Karaikudi and Chennai — every stage of learning under one trusted name." />
        </Reveal>
        <div className="grid grid-4">
          {institutionGroups.map((g, i) => {
            const { icon: Icon, desc } = groupMeta[g.id];
            return (
              <Reveal key={g.id} delay={i * 100} className="program-card">
                <span className="program-num">0{i + 1}</span>
                <span className="icon-box"><Icon size={34} weight="duotone" /></span>
                <h3>{g.label}</h3>
                <p>{desc}</p>
                <ul>
                  {g.items.slice(0, 3).map((it) => (
                    <li key={it.name + it.city}><CheckCircle size={16} weight="fill" /> {it.name}{it.city === "Chennai" ? " (Chennai)" : ""}</li>
                  ))}
                </ul>
                <Link to={`/institutions?tab=${g.id}`} className="link-arrow">
                  View all {g.items.length} <ArrowRight size={16} weight="bold" />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about bg-shade">
      <div className="container about-grid">
        <Reveal variant="from-left" className="about-media">
          <div className="about-img about-img-1"><Img src="/media/campus/05.webp" alt="Dr. Alagappa Chettiar Educational Trust building, Karaikudi" /></div>
          <div className="about-img about-img-2"><Img src="/media/chennai-school/19.webp" alt="Alagappa students in Chennai" /></div>
          <div className="about-img about-img-3"><Img src="/media/montessori/02.webp" alt="Montessori learning at Alagappa" /></div>
          <div className="about-badge">
            <span className="about-badge-num"><Counter value={30} />L+</span>
            <span>Alumni since inception</span>
          </div>
          <span className="about-ring" aria-hidden="true" />
        </Reveal>
        <Reveal variant="from-right">
          <SectionTitle sub="About Alagappa" title={<>Empowering Students to <em>Lead the Future</em></>} />
          <p className="about-lead">
            The life story of Dr. Alagappa Chettiar is an inspiration to millions in India. He brought smiles to the faces of students and their families by bringing primary, secondary, tertiary and professional education to the doorstep of the community in Tamil Nadu.
          </p>
          <p>
            His generous donations led to a galaxy of educational institutions, which formed the basis for Alagappa University, established in 1985 by the Government of Tamil Nadu. Today the Dr. Alagappa Chettiar Educational Trust and Asoka Charitable Trust continue his mission under the guidance of his family.
          </p>
          <ul className="about-points">
            <li><CheckCircle size={22} weight="fill" /> Education from play school to professional college</li>
            <li><CheckCircle size={22} weight="fill" /> A legacy of excellence spanning eight decades</li>
            <li><CheckCircle size={22} weight="fill" /> Campuses in Karaikudi and Chennai</li>
          </ul>
          <div className="about-foot">
            <Button to="/about" variant="primary">More About Us</Button>
            <div className="about-sign">
              <img src="/media/founders/02.webp" alt="" />
              <div><strong>Dr. Ramanathan Vairavan</strong><span>Chairman / Secretary</span></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Inside() {
  return (
    <section className="section inside">
      <div className="inside-bg" style={{ backgroundImage: "url(/media/campus/03-xl.webp)" }} />
      <div className="container">
        <div className="inside-top">
          <Reveal>
            <SectionTitle light sub="Explore Life at Alagappa" title={<>Inside the <em>Alagappa Group</em></>} />
          </Reveal>
          <Reveal delay={150}>
            <p className="inside-lead">Generations of families across Tamil Nadu have trusted Alagappa institutions. Our numbers tell the story of a founder’s promise kept.</p>
          </Reveal>
        </div>
        <div className="stats-row">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100} className="stat">
              <span className="stat-num"><Counter value={s.value} display={s.display} suffix={s.suffix} /></span>
              <span className="stat-label">{s.label}</span>
            </Reveal>
          ))}
        </div>
        <div className="inside-panels">
          <Reveal className="notice-card">
            <div className="notice-head">
              <h3>Admission Forms</h3>
              <span className="badge badge-gold">2026 – 27</span>
            </div>
            <ul className="notice-list">
              {notices.map((n) => (
                <li key={n.file}>
                  <span className="notice-ic"><FilePdf size={22} weight="duotone" /></span>
                  <div>
                    <small>{n.tag}</small>
                    <a href={n.file} target="_blank" rel="noopener noreferrer">{n.title}</a>
                  </div>
                  <a href={n.file} download className="notice-dl" aria-label={`Download ${n.title}`}><ArrowUpRight size={16} weight="bold" /></a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150} className="awards-card">
            <h3>Why families choose Alagappa</h3>
            <div className="awards-grid">
              <div><Medal size={34} weight="duotone" /><strong>Board toppers</strong><span>State and CBSE rank holders every year</span></div>
              <div><Trophy size={34} weight="duotone" /><strong>Champions</strong><span>Zonal & state level sports titles</span></div>
              <div><GraduationCap size={34} weight="duotone" /><strong>Alumni</strong><span>30 lakh+ graduates worldwide</span></div>
              <div><Buildings size={34} weight="duotone" /><strong>Heritage</strong><span>Institutions founded since the 1940s</span></div>
            </div>
            <Button href={site.admissionsForm} variant="gold">Apply Now</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FounderQuote() {
  return (
    <section className="section founder-quote">
      <div className="container fq-grid">
        <Reveal variant="from-left" className="fq-media">
          <div className="fq-frame">
            <Img src="/media/founders/06.webp" alt="Padma Bhushan Dr. RM. Alagappa Chettiar" />
          </div>
          <span className="fq-dots" aria-hidden="true" />
          <div className="fq-years"><strong>1909</strong><span>Born in Kottaiyur</span></div>
        </Reveal>
        <Reveal variant="from-right" className="fq-body">
          <span className="sec-sub">Our Founder</span>
          <Quotes size={64} weight="fill" className="fq-icon" />
          <blockquote>
            “In a mere 47 years, my grandfather, Dr. Alagappa Chettiar, left an indelible mark on the transformation of Karaikudi. He converted a 1,000-acre jungle into a galaxy of educational institutions that has produced over 3 million alumni.”
          </blockquote>
          <div className="fq-author">
            <div>
              <strong>Dr. Ramanathan Vairavan</strong>
              <span>Chairman, on Padma Bhushan Dr. RM. Alagappa Chettiar</span>
            </div>
          </div>
          <div className="fq-facts">
            <div><strong>1,000+</strong><span>Acres donated</span></div>
            <div><strong>18+</strong><span>Institutions founded</span></div>
            <div><strong>1946</strong><span>Knighted at 37</span></div>
          </div>
          <Button to="/founder" variant="primary">Read His Story</Button>
        </Reveal>
      </div>
    </section>
  );
}

function CampusLife() {
  return (
    <section className="section campus bg-tint">
      <div className="container">
        <div className="sec-row">
          <Reveal><SectionTitle sub="Experience Campus Life" title={<>Where Learning <em>Meets Living</em></>} className="mb-0" /></Reveal>
          <Reveal delay={120}><Button to="/gallery" variant="primary">View Gallery</Button></Reveal>
        </div>
        <div className="campus-grid">
          {campusLife.map((c, i) => (
            <Reveal key={c.title} delay={i * 100} className={`campus-tile t${i}`}>
              <Link to={c.to}>
                <Img src={c.image} alt={c.title} />
                <span className="campus-cap">
                  <strong>{c.title}</strong>
                  <span className="campus-go"><ArrowUpRight size={18} weight="bold" /></span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Leaders() {
  return (
    <section className="section leaders">
      <div className="container">
        <div className="sec-row">
          <Reveal><SectionTitle sub="Our Leadership" title={<>The Visionaries <em>Behind Alagappa</em></>} className="mb-0" /></Reveal>
          <Reveal delay={120}><Button to="/about?tab=management" variant="primary">Meet Management</Button></Reveal>
        </div>
        <div className="grid grid-3">
          {leaders.map((p, i) => (
            <Reveal key={p.name} delay={i * 120} className="leader-card">
              <Link to={p.to}>
                <div className="leader-img"><Img src={p.image} alt={p.name} /></div>
                <div className="leader-info">
                  <h3>{p.name}</h3>
                  <span>{p.role}</span>
                  <span className="leader-go"><ArrowUpRight size={18} weight="bold" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Admissions() {
  return (
    <section className="section admissions">
      <div className="container adm-grid">
        <Reveal variant="from-left">
          <SectionTitle light sub="Apply Today" title={<>Admissions <em>Open Now</em></>} />
          <p className="adm-text">Give your child the Alagappa advantage — a value-based education enriched with love, humility, knowledge and wisdom, in a caring environment where every student can discover their innate talents.</p>
          <ul className="adm-points">
            <li><CheckCircle size={20} weight="fill" /> Play school, Montessori, Matriculation & CBSE</li>
            <li><CheckCircle size={20} weight="fill" /> College for Women & College of Nursing</li>
            <li><CheckCircle size={20} weight="fill" /> Classical performing arts programs</li>
          </ul>
        </Reveal>
        <Reveal variant="from-right" className="adm-card">
          <div className="adm-card-img"><Img src="/media/montessori/09.webp" alt="Alagappa students walking to class" /></div>
          <div className="adm-card-body">
            <h3>Application Form</h3>
            <p>Fill in the online admission enquiry and our team will reach out with the next steps for your chosen school.</p>
            <Button href={site.admissionsForm} variant="gold" className="btn-block">Apply Online</Button>
            <Link to="/contact" className="link-arrow" style={{ marginTop: 16 }}>Have a question? Contact us <ArrowRight size={16} weight="bold" /></Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CampusMapSection() {
  return (
    <section className="section campus-map-sec bg-tint">
      <div className="container">
        <Reveal>
          <SectionTitle center sub="Explore Our Campus" title={<>Find Your Way Around <em>Alagappapuram</em></>} desc="Our schools, colleges and sports facilities sit together on one green campus in Karaikudi. Tap a pin or a name to see where it is and get directions." />
        </Reveal>
        <Reveal variant="zoom">
          <CampusMap />
        </Reveal>
      </div>
    </section>
  );
}

function News() {
  return (
    <section className="section news">
      <div className="container">
        <div className="sec-row">
          <Reveal><SectionTitle sub="News & Events" title={<>Latest from <em>Our Campuses</em></>} className="mb-0" /></Reveal>
          <Reveal delay={120}><Button to="/gallery" variant="primary">View All</Button></Reveal>
        </div>
        <div className="grid grid-4">
          {news.map((n, i) => (
            <Reveal key={n.title} delay={i * 100} className="card news-card">
              <Link to={n.to} className="card-img"><Img src={n.image} alt={n.title} /></Link>
              <div className="card-body">
                <div className="news-meta">
                  <span><Tag size={14} weight="fill" /> {n.category}</span>
                  {n.date && <span><CalendarBlank size={14} weight="fill" /> {n.date}</span>}
                </div>
                <h3><Link to={n.to}>{n.title}</Link></h3>
                <p>{n.text}</p>
                <Link to={n.to} className="link-arrow">Read more <ArrowRight size={16} weight="bold" /></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function LogoMarquee() {
  const all = institutionGroups.flatMap((g) => g.items).filter(
    (v, i, a) => a.findIndex((x) => x.logo === v.logo) === i
  );
  const [paused, setPaused] = useState(false);
  return (
    <section className="marquee-sec">
      <div className="container">
        <p className="marquee-title"><MapPin size={16} weight="fill" /> Our family of Alagappa institutions in Karaikudi and Chennai</p>
      </div>
      <div className={`marquee ${paused ? "paused" : ""}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="marquee-track">
          {[...all, ...all].map((it, i) => (
            <div className="marquee-item" key={i} title={`${it.name}, ${it.city}`} aria-hidden={i >= all.length}>
              <img src={it.logo} alt={i < all.length ? it.name : ""} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <QuickLinks />
      <Programs />
      <About />
      <Inside />
      <FounderQuote />
      <CampusLife />
      <Leaders />
      <Admissions />
      <CampusMapSection />
      <News />
      <LogoMarquee />
    </>
  );
}
