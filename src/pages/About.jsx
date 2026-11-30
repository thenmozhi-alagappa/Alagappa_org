import { useState } from "react";
import { Link } from "react-router-dom";
import { Users } from "@phosphor-icons/react/dist/csr/Users";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/csr/EnvelopeSimple";
import { Target } from "@phosphor-icons/react/dist/csr/Target";
import { Newspaper } from "@phosphor-icons/react/dist/csr/Newspaper";
import { Eye } from "@phosphor-icons/react/dist/csr/Eye";
import { Star } from "@phosphor-icons/react/dist/csr/Star";
import { Heart } from "@phosphor-icons/react/dist/csr/Heart";
import { Lightbulb } from "@phosphor-icons/react/dist/csr/Lightbulb";
import { Quotes } from "@phosphor-icons/react/dist/csr/Quotes";
import { CalendarBlank } from "@phosphor-icons/react/dist/csr/CalendarBlank";
import { MapPin } from "@phosphor-icons/react/dist/csr/MapPin";
import { CaretDown } from "@phosphor-icons/react/dist/csr/CaretDown";
import { Medal } from "@phosphor-icons/react/dist/csr/Medal";
import { GraduationCap } from "@phosphor-icons/react/dist/csr/GraduationCap";
import { Buildings } from "@phosphor-icons/react/dist/csr/Buildings";
import { Certificate } from "@phosphor-icons/react/dist/csr/Certificate";
import { MaskHappy } from "@phosphor-icons/react/dist/csr/MaskHappy";
import { PenNib } from "@phosphor-icons/react/dist/csr/PenNib";
import { ArrowRight } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { PageBanner, SectionTitle, Reveal, Img, Tabs, Button } from "@/components/ui";
import { govInstitutions } from "@/data/site";
import { useTab } from "@/hooks/useTab";
import "./about.css";

/* ------------------------------------------------------------------ */
/* Content (verbatim from the original alagappa.org About page)        */
/* ------------------------------------------------------------------ */

const TABS = [
  { id: "management", label: "Management", icon: <Users size={18} weight="duotone" /> },
  { id: "letter", label: "Letter from Management", icon: <EnvelopeSimple size={18} weight="duotone" /> },
  { id: "mission", label: "Vision & Mission", icon: <Target size={18} weight="duotone" /> },
  { id: "press", label: "Press Releases", icon: <Newspaper size={18} weight="duotone" /> },
];

const TAB_META = {
  management: { sub: "Our Leadership", title: <>Leadership <em>Guiding</em> the Alagappa Group</>, desc: "Leadership guiding the Alagappa Group of Educational Institutions" },
  letter: { sub: "Letter from Management", title: <>A Message from <em>Dr. Umayal Ramanathan</em></>, desc: null },
  mission: { sub: "Vision & Mission", title: <>Our <em>Guiding Principles</em></>, desc: "Our guiding principles for educational excellence" },
  press: { sub: "Press Releases", title: <>News &amp; <em>Announcements</em></>, desc: "News and announcements from the Alagappa Group" },
};

const leaders = [
  {
    id: "vairavan",
    name: "Dr. Ramanathan Vairavan",
    role: "Chairman / Secretary",
    image: "/media/founders/02.webp",
    alt: "Portrait of Dr. Ramanathan Vairavan, Chairman and Secretary",
    tone: "light",
    // Original bio, split into paragraphs for readability (text unchanged)
    bio: [
      "Dr. Ramanathan Vairavan serves as the Chairman and Secretary of the Alagappa Group of Educational Institutions, overseeing and managing the education of over 8,000 students across the group's colleges and schools. Dr. Vairavan holds a B.S. in Chemical Engineering from AC Tech (Alagappa College of Technology), an M.S. in Biomedical Engineering from Washington University, and an MBA from Fairleigh Dickinson University. He was awarded his doctorate from Alagappa University in 2018.",
      "A visionary leader committed to expanding access to quality education, Dr. Vairavan founded the Alagappa Performing Arts Academy in 2005, dedicated to preserving and promoting the traditional performing arts of Tamil Nadu.",
      "Beyond his role in the Alagappa institutions, Dr. Vairavan serves as the President of Tamil Isai Sangam and is a Syndicate Member at Alagappa University, contributing to the strategic direction and governance of higher education in the region.",
    ],
    facts: [
      { icon: GraduationCap, value: "8,000+", label: "Students under his care" },
      { icon: MaskHappy, value: "2005", label: "Founded Alagappa Performing Arts Academy" },
      { icon: Certificate, value: "2018", label: "Doctorate from Alagappa University" },
    ],
  },
  {
    id: "umayal",
    name: "Late Dr. Mrs. Umayal Ramanathan",
    role: "Former Secretary, Alagappa Educational Trust",
    image: "/media/founders/09.webp",
    alt: "Portrait of the late Dr. Mrs. Umayal Ramanathan",
    tone: "dark",
    memorial: true,
    bio: [
      "Dr. Mrs. Umayal Ramanathan, the beloved daughter of the founder Dr. R.M. Alagappa Chettiar, served as Secretary of the Alagappa Educational Trust for decades, carrying forward her father's vision of educational excellence with unwavering dedication. She was instrumental in the founding of Alagappa University in 1985, a milestone that cemented the legacy of the Alagappa educational movement and elevated it to the level of a state university offering a wide range of academic programs.",
      "In recognition of her outstanding contributions to education and social welfare, Dr. Umayal Ramanathan was honoured with the prestigious Indira Gandhi Priyadarshini Award in 1994. She was also conferred the Doctor of Letters by Alagappa University in 1987 and by Madras University in 2007, reflecting the deep respect and admiration she commanded in academic circles.",
    ],
    facts: [
      { icon: Buildings, value: "1985", label: "Alagappa University founded" },
      { icon: Medal, value: "1994", label: "Indira Gandhi Priyadarshini Award" },
      { icon: Certificate, value: "D.Litt.", label: "Alagappa University 1987 · Madras University 2007" },
    ],
  },
];

const values = [
  { icon: Star, title: "Excellence", description: "We strive for the highest standards in everything we do, from academics to athletics." },
  { icon: Heart, title: "Integrity", description: "We build character through honest, ethical behavior and moral leadership." },
  { icon: Users, title: "Community", description: "We foster a supportive environment where every individual feels valued and belongs." },
  { icon: Lightbulb, title: "Innovation", description: "We embrace creativity and forward-thinking to prepare students for the future." },
];

const pressReleases = [
  {
    id: "atea-2023",
    date: "September 23, 2023",
    location: "San Francisco, California, USA",
    title: "Dr. Ramanathan Vairavan Honored with Lifetime Achievement Award by ATEA, USA",
    image: "/media/founders/02.webp",
    body: [
      { type: "text", text: "Dr. Ramanathan Vairavan, an esteemed entrepreneur and educationalist, was recently bestowed with the prestigious Lifetime Achievement Award by the American Tamil Entrepreneurs Association (ATEA) for his remarkable contributions to education, arts, and philanthropy, in tandem with his lifelong dedication to transforming lives. The award ceremony took place during CATEALYZE — ATEA's Annual Leadership and Technology Conference — with attendance by about 350 entrepreneurs, investors, and venture capitalists." },
      { type: "text", text: "Dr. Vairavan, the grandson of the revered philanthropist Dr. RM. Alagappa Chettiar, holds a distinguished career spanning over four decades in the healthcare industry and education sectors. His extensive experience, including executive roles in multinational companies, ultimately led him to establish a pioneering biotechnology company that revolutionized disease signatures through genomic and proteomic profiling. Presently, Dr. Vairavan directs his expertise and passion at DiaCarta, a molecular diagnostics company that has developed innovative technologies enhancing patient care through precision diagnostics in cancer treatment." },
      { type: "text", text: "At the heart of Dr. Vairavan's achievements lies his profound commitment to education and philanthropy. As Chairman of the Dr. Alagappa Chettiar Educational Trust in Karaikudi and the Asoka Charitable Trust in Chennai, he oversees the education of over 8,000 students across various educational levels." },
      { type: "quote", text: "In a mere 47 years, my grandfather, Dr. Alagappa Chettiar, left an indelible mark on the transformation of Karaikudi. He converted a 1,000-acre jungle into a galaxy of educational institutions that has produced over 3 million alumni. Entrepreneurs need to develop the heart to give back to society." },
      { type: "text", text: "Dr. Vairavan also announced that he was on a mission to build a College of Medical Sciences including a College of Ayurvedic Medicine at Karaikudi to further enhance the spectrum of education and benefit the community." },
      { type: "text", text: "His academic credentials include a BS in Chemical Engineering from AC Tech, Madras, an MS in Biomedical Engineering from Washington University, St. Louis, and an MBA from Fairleigh Dickinson University. He was conferred with an honorary doctorate by Alagappa University, Tamil Nadu, in 2018 and is a Distinguished Alumni Awardee of AC Tech, Anna University." },
      { type: "text", text: "His contributions extend beyond business and academia, encompassing roles as a Syndicate Member of Alagappa University and President of the Tamil Issai Sangam in Karaikudi. The Lifetime Achievement Award from ATEA stands as a testament to Dr. Vairavan's impactful journey and unwavering dedication to education, arts, and philanthropy." },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Tabs                                                                */
/* ------------------------------------------------------------------ */

function Management() {
  return (
    <div className="ab-leaders">
      {leaders.map((m, i) => (
        <article key={m.id} className={`ab-leader ${i % 2 ? "ab-leader--flip" : ""}`}>
          <Reveal variant={i % 2 ? "from-right" : "from-left"} className="ab-portrait">
            <div className={`ab-portrait-frame ab-portrait-frame--${m.tone}`}>
              <Img src={m.image} alt={m.alt} />
            </div>
            <span className="ab-portrait-dots" aria-hidden="true" />
            <div className="ab-portrait-plate">
              <strong>{m.name}</strong>
              <span>{m.role}</span>
            </div>
          </Reveal>
          <Reveal variant={i % 2 ? "from-left" : "from-right"} delay={120} className="ab-leader-body">
            <span className="sec-sub">{m.memorial ? "In Loving Memory" : "Leadership"}</span>
            <h3 className="ab-leader-name">{m.name}</h3>
            <p className="ab-leader-role">{m.role}</p>
            <div className="divider-gold" />
            {m.bio.map((p, k) => (
              <p key={k} className={k === 0 ? "ab-leader-lead" : ""}>{p}</p>
            ))}
            <ul className="ab-facts">
              {m.facts.map(({ icon: Icon, value, label }) => (
                <li key={label}>
                  <span className="ab-fact-ic"><Icon size={22} weight="duotone" /></span>
                  <span><strong>{value}</strong><small>{label}</small></span>
                </li>
              ))}
            </ul>
          </Reveal>
        </article>
      ))}
    </div>
  );
}

function Letter() {
  return (
    <div className="ab-letter">
      <Reveal as="aside" variant="from-left" className="ab-letter-aside">
        <div className="ab-letter-card">
          <div className="ab-letter-photo">
            <Img src="/media/founders/07.webp" alt="Dr. Umayal Ramanathan" />
          </div>
          <div className="ab-letter-from">
            <small>From the Desk of</small>
            <strong>Dr. Umayal Ramanathan</strong>
            <span>Former Secretary, Alagappa Educational Trust</span>
          </div>
        </div>
        <div className="ab-letter-stat">
          <strong>30,00,000+</strong>
          <span>students graduated from Alagappa institutions since inception</span>
        </div>
      </Reveal>

      <Reveal as="article" className="ab-letter-paper">
        <span className="ab-letter-mark" aria-hidden="true"><PenNib size={26} weight="duotone" /></span>
        <div className="prose ab-prose">
          <p className="ab-dropcap">
            It is indeed with great pleasure that we present to you an encapsulation of the accomplishments of our revered founder, the legend of Chettinad, Dr. RM. Alagappa Chettiar.
          </p>
          <p>
            Today with more than 30,00,000 students graduating from the various Alagappa institutions since its inception, the life story of Alagappa Chettiar is an inspiration to millions in India, as he brought smiles to the faces of students and their families by bringing primary, secondary, tertiary and professional education to the doorstep of the community in Tamil Nadu. His generous donations led to the establishment of a galaxy of educational institutions, which formed the basis for the establishment of the Alagappa University in 1985 by the Government of Tamil Nadu. When he died prematurely at the age of 48, Dr. Alagappa Chettiar had redefined philanthropy and contributed more to the betterment of education in Tamil Nadu than any other person had done until then.
          </p>
          <blockquote className="ab-pullquote">
            <Quotes size={34} weight="fill" aria-hidden="true" />
            <span>Dr. Alagappa Chettiar had redefined philanthropy and contributed more to the betterment of education in Tamil Nadu than any other person had done until then.</span>
          </blockquote>
          <p>
            Following his premature death, his daughter Mrs. Umayal Ramanathan assumed the responsibility to manage all the institutions that he founded. In 1968 to fulfil her father's dream of making these institutions a University she donated 450 acres of land in Karaikudi with functioning professional institutions to the Tamil Nadu Government. Key institutions that were handed over were the Alagappa College of Arts &amp; Science, Alagappa Chettiar College of Engineering &amp; Technology, Alagappa Polytechnic and the Alagappa College of Physical Education. The Alagappa University was formed in 1985 by the State Government of Tamil Nadu and is recognized by the Government of India through the University Grants Commission. It has 14 full-fledged departments offering regular postgraduate, M.Phil., Ph.D. programs in Education; Physical Education; Institute of Management; Bank management; Corporate Secretaryship; International Business and Commerce; Tamil; Women's Studies; Biotechnology; Computer Science and Engineering; Industrial Chemistry; Mathematics; Oceanography and Coastal Area Studies. The Directorate of Distance Education established in 1992 offers under graduate, post graduate &amp; M. Phil Programs in the disciplines of Management, Computer Applications, Science, Education, Languages and Performing Arts.
          </p>
          <p>
            The remaining institutions are managed by Dr. Alagappa Chettiar Educational Trust &amp; Asoka Charitable Trust that he established and is now being continued to be managed by his family. Links stated below are provided to the institutions that were donated by the family to the Government of Tamil Nadu.
          </p>
        </div>

        <div className="ab-signatures">
          <div className="ab-sign">
            <span className="ab-sign-script">Dr. Umayal Ramanathan</span>
            <strong>Dr. Umayal Ramanathan</strong>
            <small>Secretary &amp; Correspondent</small>
          </div>
          <div className="ab-sign">
            <span className="ab-sign-script">Ramanathan Vairavan</span>
            <strong>Ramanathan Vairavan</strong>
            <small>Chairman</small>
          </div>
        </div>

        <div className="ab-gov">
          <h3>Institutions donated to the Government of Tamil Nadu</h3>
          <ul className="ab-gov-list">
            {govInstitutions.map((g) => (
              <li key={g.name}>
                <span className="ab-gov-logo"><img src={g.logo} alt="" loading="lazy" /></span>
                <span><strong>{g.name}</strong><small>{g.city}</small></span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}

function Mission() {
  return (
    <>
      <div className="ab-mv">
        <Reveal variant="from-left" className="ab-mv-card ab-mv-card--mission">
          <span className="ab-mv-ic"><Target size={34} weight="duotone" /></span>
          <span className="ab-mv-label">Our Mission</span>
          <p>“To nurture students in the pursuit of knowledge and create institutions of excellence that produce proactive and responsible citizens.”</p>
        </Reveal>
        <Reveal variant="from-right" delay={120} className="ab-mv-card ab-mv-card--vision">
          <span className="ab-mv-ic"><Eye size={34} weight="duotone" /></span>
          <span className="ab-mv-label">Our Vision</span>
          <p>“To promote a value based education enriched with qualities of love, humility, knowledge and wisdom effectively to inspire student achievements. To provide a caring and inspiring Academics ambience where each student is enabled to surface his innate talents and realize his full potential.”</p>
        </Reveal>
      </div>

      <Reveal className="ab-values-head">
        <SectionTitle center sub="Core Values" title={<>What We <em>Stand For</em></>} />
      </Reveal>
      <div className="grid grid-4">
        {values.map(({ icon: Icon, title, description }, i) => (
          <Reveal key={title} delay={i * 100} className="card ab-value">
            <span className="ab-value-num" aria-hidden="true">0{i + 1}</span>
            <span className="icon-box"><Icon size={32} weight="duotone" /></span>
            <h3>{title}</h3>
            <p>{description}</p>
          </Reveal>
        ))}
      </div>
    </>
  );
}

function PressCard({ release }) {
  const [open, setOpen] = useState(false);
  const [month, day, year] = release.date.replace(",", "").split(" ");
  const bodyId = `press-${release.id}`;
  const [lead, ...rest] = release.body;
  return (
    <Reveal as="article" className="card ab-press">
      <div className="ab-press-media">
        <Img src={release.image} alt="Dr. Ramanathan Vairavan" />
        <div className="ab-press-date" aria-hidden="true">
          <span>{month.slice(0, 3)}</span>
          <strong>{day}</strong>
          <span>{year}</span>
        </div>
      </div>
      <div className="ab-press-body">
        <div className="ab-press-meta">
          <span className="badge badge-gold">Press Release</span>
          <span><CalendarBlank size={16} weight="duotone" /> <time dateTime="2023-09-23">{release.date}</time></span>
          <span><MapPin size={16} weight="duotone" /> {release.location}</span>
        </div>
        <h3 className="ab-press-title">{release.title}</h3>
        <p className="ab-press-lead">{lead.text}</p>

        <div id={bodyId} className={`ab-press-full ${open ? "open" : ""}`} hidden={!open}>
          {rest.map((para, i) =>
            para.type === "quote" ? (
              <blockquote key={i} className="ab-press-quote">
                <Quotes size={28} weight="fill" aria-hidden="true" />
                <p>“{para.text}”</p>
                <cite>— Dr. Ramanathan Vairavan</cite>
              </blockquote>
            ) : (
              <p key={i}>{para.text}</p>
            )
          )}
        </div>

        <button
          type="button"
          className="ab-press-toggle"
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Show less" : "Read full release"}
          <CaretDown size={16} weight="bold" className={open ? "flip" : ""} />
        </button>
      </div>
    </Reveal>
  );
}

function Press() {
  return (
    <div className="ab-press-list">
      {pressReleases.map((r) => <PressCard key={r.id} release={r} />)}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function About() {
  const [tab, setTab] = useTab(["management", "letter", "mission", "press"], "management");
  const meta = TAB_META[tab];

  return (
    <>
      <PageBanner
        title="About Us"
        subtitle="Eight decades of carrying forward the vision of Padma Bhushan Dr. RM. Alagappa Chettiar — the people, principles and story behind the Alagappa Group."
        image="/media/campus/03-xl.webp"
      />

      <section className={`section ab-section ab-section--${tab}`}>
        <span className="ab-bg-ring" aria-hidden="true" />
        <div className="container">
          <Tabs items={TABS} active={tab} onChange={setTab} />

          <div role="tabpanel" aria-label={TABS.find((t) => t.id === tab).label} key={tab} className="ab-panel">
            <Reveal>
              <SectionTitle center sub={meta.sub} title={meta.title} desc={meta.desc} />
            </Reveal>
            {tab === "management" && <Management />}
            {tab === "letter" && <Letter />}
            {tab === "mission" && <Mission />}
            {tab === "press" && <Press />}
          </div>
        </div>
      </section>

      <section className="ab-cta-wrap">
        <div className="container">
          <Reveal className="ab-cta">
            <div>
              <span className="sec-sub">The Founder's Legacy</span>
              <h2>Discover the life of Dr. RM. Alagappa Chettiar</h2>
              <p>Read the story of the philanthropist who turned a 1,000-acre jungle into a galaxy of institutions.</p>
            </div>
            <div className="ab-cta-actions">
              <Button to="/founder" variant="gold">Our Founder</Button>
              <Link to="/institutions" className="ab-cta-link">Explore institutions <ArrowRight size={16} weight="bold" /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
