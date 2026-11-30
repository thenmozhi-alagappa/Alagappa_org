import { useState } from "react";
import { HandHeart } from "@phosphor-icons/react/dist/csr/HandHeart";
import { Student } from "@phosphor-icons/react/dist/csr/Student";
import { GraduationCap } from "@phosphor-icons/react/dist/csr/GraduationCap";
import { Buildings } from "@phosphor-icons/react/dist/csr/Buildings";
import { Bank } from "@phosphor-icons/react/dist/csr/Bank";
import { CreditCard } from "@phosphor-icons/react/dist/csr/CreditCard";
import { QrCode } from "@phosphor-icons/react/dist/csr/QrCode";
import { Copy } from "@phosphor-icons/react/dist/csr/Copy";
import { Check } from "@phosphor-icons/react/dist/csr/Check";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/csr/EnvelopeSimple";
import { PaypalLogo } from "@phosphor-icons/react/dist/csr/PaypalLogo";
import { MapPin } from "@phosphor-icons/react/dist/csr/MapPin";
import { Money } from "@phosphor-icons/react/dist/csr/Money";
import { Sparkle } from "@phosphor-icons/react/dist/csr/Sparkle";
import { PageBanner, SectionTitle, Reveal, Img, Button } from "@/components/ui";
import "./donate.css";

/* Payment details — verbatim from the original alagappa.org Donate page */
const donationDetails = {
  usa: {
    title: "In USA",
    checks: "Payable to Alagappa Foundation",
    mailTo: "1647 Andorre Glen, Escondido, CA 92029",
    paypal: "https://www.paypal.com/donate/?hosted_button_id=C68Y9LXAS5X78",
  },
  india: {
    title: "In INDIA",
    upiId: "113014291081181@cnrb",
    bankName: "Canara Bank",
    accountNumber: "0903101081181",
    ifscCode: "CNRB0000903",
    branch: "Karaikudi, Tamil Nadu",
  },
};

const QUERY_EMAIL = "admin@alagappa.org";

const impact = [
  { icon: Student, title: "Students & programs", text: "Support schools, colleges and student development programs." },
  { icon: GraduationCap, title: "Scholarships & facilities", text: "Sustain scholarships, facilities and educational innovation." },
  { icon: Buildings, title: "A living legacy", text: "Continue the legacy of Dr. RM. Alagappa Chettiar." },
];

function CopyButton({ value, label }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — value is still selectable on screen */
    }
  };
  return (
    <button
      type="button"
      className={`dn-copy ${copied ? "done" : ""}`}
      onClick={copy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      title={copied ? "Copied" : `Copy ${label}`}
    >
      {copied ? <Check size={16} weight="bold" /> : <Copy size={16} weight="bold" />}
    </button>
  );
}

function DetailRow({ label, value, copy, children }) {
  return (
    <div className="dn-row">
      <dt>{label}</dt>
      <dd>
        <span className="dn-val">{children || value}</span>
        {copy && <CopyButton value={value} label={label} />}
      </dd>
    </div>
  );
}

export default function Donate() {
  const { india, usa } = donationDetails;

  return (
    <>
      <PageBanner
        title="Donate"
        subtitle="Help continue a legacy of service and education that has transformed generations in Karaikudi and beyond."
        image="/media/apaa/01-xl.webp"
      />

      {/* ---------- Appeal ---------- */}
      <section className="section dn-intro">
        <div className="container dn-intro-grid">
          <Reveal variant="from-left" className="dn-intro-media">
            <div className="dn-intro-frame">
              <Img src="/media/founders/06.webp" alt="Padma Bhushan Dr. RM. Alagappa Chettiar" />
            </div>
            <div className="dn-intro-badge">
              <HandHeart size={34} weight="duotone" />
              <span><strong>Gave everything</strong>including his home, for education</span>
            </div>
            <span className="dn-intro-ring" aria-hidden="true" />
          </Reveal>

          <Reveal variant="from-right" className="dn-intro-body">
            <SectionTitle sub="Support Our Mission" title={<>Donate to the <em>Alagappa Mission</em></>} />
            <p className="dn-lead">
              Late Dr. RM. Alagappa Chettiar, the philanthropist and visionary who transformed Karaikudi by establishing a galaxy of educational institutions, donated all his wealth including his home to bring primary, secondary and tertiary education to this rural community.
            </p>
            <p>
              We appeal to you to support our projects through your generous contributions and help continue this legacy of service and education.
            </p>

            <div className="dn-helps">
              <div className="dn-helps-head">
                <span className="dn-helps-ic"><Sparkle size={20} weight="fill" /></span>
                <div>
                  <small>Your contribution helps</small>
                  <h3>Expand education, opportunity and service</h3>
                </div>
              </div>
              <ul className="dn-impact">
                {impact.map(({ icon: Icon, title, text }) => (
                  <li key={title}>
                    <span className="dn-impact-ic"><Icon size={24} weight="duotone" /></span>
                    <span><strong>{title}</strong>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="dn-intro-actions">
              <Button href="#ways-to-give" variant="primary">Ways to Give</Button>
              <Button href={usa.paypal} variant="gold">Donate via PayPal</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Ways to give ---------- */}
      <section id="ways-to-give" className="section dn-ways bg-tint">
        <span className="dn-ways-dots" aria-hidden="true" />
        <div className="container">
          <Reveal>
            <SectionTitle
              center
              sub="Ways to Give"
              title={<>Give from <em>India</em> or the <em>USA</em></>}
              desc="Scan a QR code with your banking app, transfer directly, or send a check — every contribution supports Alagappa students."
            />
          </Reveal>

          <div className="dn-cards">
            {/* India */}
            <Reveal as="article" className="dn-card" aria-labelledby="dn-india">
              <header className="dn-card-head">
                <span className="dn-flag" aria-hidden="true">IN</span>
                <div>
                  <small>Donate</small>
                  <h3 id="dn-india">{india.title}</h3>
                </div>
                <span className="dn-card-ic"><Bank size={26} weight="duotone" /></span>
              </header>

              <div className="dn-qr">
                <div className="dn-qr-img">
                  <img src="/donate/donate_qr_india.jpg" alt="UPI QR code for donations in India" loading="lazy" width="220" height="220" />
                </div>
                <div className="dn-qr-text">
                  <span className="dn-qr-label"><QrCode size={18} weight="bold" /> Scan QR to donate</span>
                  <p>Open any UPI app (Google Pay, PhonePe, Paytm, BHIM) and scan the code.</p>
                </div>
              </div>

              <div className="dn-details">
                <h4 className="dn-sub"><Money size={18} weight="duotone" /> UPI</h4>
                <dl>
                  <DetailRow label="UPI ID" value={india.upiId} copy />
                </dl>
                <h4 className="dn-sub"><Bank size={18} weight="duotone" /> Bank transfer</h4>
                <dl>
                  <DetailRow label="Bank Name" value={india.bankName} />
                  <DetailRow label="Account Number" value={india.accountNumber} copy />
                  <DetailRow label="IFSC Code" value={india.ifscCode} copy />
                  <DetailRow label="Branch" value={india.branch} />
                </dl>
              </div>
            </Reveal>

            {/* USA */}
            <Reveal as="article" delay={120} className="dn-card" aria-labelledby="dn-usa">
              <header className="dn-card-head">
                <span className="dn-flag" aria-hidden="true">US</span>
                <div>
                  <small>Donate</small>
                  <h3 id="dn-usa">{usa.title}</h3>
                </div>
                <span className="dn-card-ic"><CreditCard size={26} weight="duotone" /></span>
              </header>

              <div className="dn-qr">
                <div className="dn-qr-img">
                  <img src="/donate/donate_qr_usa.png" alt="QR code for donations in the USA" loading="lazy" width="220" height="220" />
                </div>
                <div className="dn-qr-text">
                  <span className="dn-qr-label"><QrCode size={18} weight="bold" /> Scan QR to donate</span>
                  <p>Scan with your phone camera to donate online.</p>
                </div>
              </div>

              <div className="dn-details">
                <h4 className="dn-sub"><EnvelopeSimple size={18} weight="duotone" /> By check</h4>
                <dl>
                  <DetailRow label="Checks" value={usa.checks} />
                  <DetailRow label="Mail to" value={usa.mailTo} copy>
                    <span className="dn-addr"><MapPin size={16} weight="fill" /> {usa.mailTo}</span>
                  </DetailRow>
                </dl>
                <h4 className="dn-sub"><PaypalLogo size={18} weight="duotone" /> Online</h4>
                <dl>
                  <DetailRow label="PayPal" value="Donate via PayPal">
                    <a href={usa.paypal} target="_blank" rel="noopener noreferrer" className="dn-link">Donate via PayPal</a>
                  </DetailRow>
                </dl>
              </div>

              <Button href={usa.paypal} variant="primary" className="btn-block dn-card-btn">
                Donate via PayPal
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Queries ---------- */}
      <section className="dn-query-wrap">
        <div className="container">
          <Reveal className="dn-query">
            <span className="dn-query-ic"><EnvelopeSimple size={30} weight="duotone" /></span>
            <div className="dn-query-text">
              <h2>For any queries</h2>
              <p>
                Please feel free to mail us at <a href={`mailto:${QUERY_EMAIL}`}>{QUERY_EMAIL}</a> for any donation-related queries.
              </p>
            </div>
            <Button href={`mailto:${QUERY_EMAIL}`} variant="gold">Email Us</Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
