import Image from "next/image";
import Script from "next/script";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Droplets,
  Fan,
  Gauge,
  HardHat,
  HeartPulse,
  Hotel,
  Landmark,
  Mail,
  MapPin,
  PaintRoller,
  Phone,
  School,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";
import { MobileMenu } from "@/components/MobileMenu";
import { QuoteForm } from "@/components/QuoteForm";
import {
  company,
  inspectionOffer,
  industries,
  processSteps,
  reportingMetrics,
  services,
  strengths,
  whatsappHref,
} from "@/data/company";
import { siteConfig } from "@/lib/site";

const serviceIcons = [Building2, Zap, Droplets, Gauge, Fan, PaintRoller];
const industryIcons = [Building2, HeartPulse, Landmark, Hotel, School, Sparkles, ShoppingBag, Building2];

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    name: company.name,
    "@id": `${siteConfig.url}/#business`,
    url: siteConfig.url,
    description: company.description,
    email: company.email,
    telephone: company.primaryPhone,
    areaServed: { "@type": "Country", name: "Nigeria" },
    image: `${siteConfig.url}/opengraph-image`,
    logo: `${siteConfig.url}/brand/kan-powers-ventures-icon.png`,
    sameAs: [company.instagramUrl],
    contactPoint: company.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.href.replace("tel:", ""),
      contactType: "customer service",
      areaServed: "NG",
    })),
  };

  return (
    <>
      <Script
        id="kan-powers-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#top" aria-label="Kan Powers Ventures home">
            <Image className="brand-icon" src="/brand/kan-powers-ventures-icon-web.png" alt="" width={44} height={34} priority />
            <Image className="brand-wordmark" src="/brand/kan-powers-ventures-wordmark-web.png" alt="" width={185} height={34} priority />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#services">Services</a><a href="#about">About</a><a href="#industries">Industries</a>
            <a href="#reporting">Reporting</a><a href="#contact">Contact</a>
          </nav>
          <a className="button button-small header-cta" href="#quote">Book free inspection</a>
          <MobileMenu />
        </div>
      </header>

      <main id="top">
        <section className="hero section-dark">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-light"><span /> Reliable maintenance across Nigeria</p>
              <p className="offer-pill"><CheckCircle2 aria-hidden="true" /> {inspectionOffer.short}</p>
              <h1>Property care that keeps life and business moving.</h1>
              <p className="hero-lede">Dependable repairs, preventive maintenance and facility support for estates, organisations and commercial properties.</p>
              <div className="hero-actions">
                <a className="button" href="#quote">Book a free inspection <ArrowRight aria-hidden="true" /></a>
                <a className="button button-outline" href={whatsappHref()} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
              </div>
              <a className="hero-phone" href={company.phones[0].href}><Phone aria-hidden="true" /> Call {company.primaryPhone}</a>
              <p className="slogan">With Powers, yes you Kan.</p>
            </div>
            <div className="hero-visual">
              <Image src="/images/kpms-electrical-maintenance-v2.png" alt="Nigerian electrical technician reviewing plans beside a control panel" fill priority sizes="(max-width: 900px) 100vw, 48vw" />
              <div className="hero-badge"><ShieldCheck aria-hidden="true" /><span><strong>Safety-led service</strong><small>Careful work. Clear communication.</small></span></div>
            </div>
          </div>
        </section>

        <div className="promise-bar"><div className="container promise-grid"><span>First inspection free</span><span>Professional service</span><span>Clear quotes before work</span></div></div>

        <section id="about" className="section about-section">
          <div className="container about-grid">
            <div>
              <p className="eyebrow"><span /> About Kan Powers</p>
              <h2>Maintenance is more than repair. It is how you preserve value.</h2>
            </div>
            <div className="about-copy">
              <p>Kan Powers Ventures provides practical, cost-conscious maintenance and facility support for residential, commercial and institutional properties.</p>
              <p>We help clients keep buildings safe, functional and dependable through responsive repairs and planned preventive care.</p>
              <div className="hse-note"><HardHat aria-hidden="true" /><p><strong>Health, safety &amp; environment</strong> We prioritise safe working practices, responsible risk management and respect for every property.</p></div>
            </div>
          </div>
        </section>

        <section id="services" className="section section-warm">
          <div className="container">
            <div className="section-heading split-heading"><div><p className="eyebrow"><span /> What we maintain</p><h2>One reliable team for the work your property needs.</h2></div><p>From everyday faults to planned servicing, Kan Powers Ventures coordinates the right support and keeps you informed from assessment to follow-up.</p></div>
            <div className="service-grid">
              {services.map((service, index) => {
                const Icon = serviceIcons[index];
                return <article className="service-card" key={service.title}><div className="service-icon"><Icon aria-hidden="true" /></div><p className="card-number">0{index + 1}</p><h3>{service.title}</h3><p>{service.description}</p><ul>{service.items.map((item) => <li key={item}><CheckCircle2 aria-hidden="true" />{item}</li>)}</ul><a href={whatsappHref(service.title)} target="_blank" rel="noreferrer" aria-label={`Ask Kan Powers Ventures about ${service.title} on WhatsApp`}>Ask about this service <ArrowRight aria-hidden="true" /></a></article>;
              })}
            </div>
          </div>
        </section>

        <section className="section process-section">
          <div className="container">
            <div className="section-heading centered"><p className="eyebrow"><span /> A straightforward process</p><h2>Clear steps. No unnecessary complications.</h2></div>
            <ol className="process-grid">{processSteps.map((step, index) => <li key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol>
            <p className="process-note"><CheckCircle2 aria-hidden="true" /> {inspectionOffer.detail}</p>
          </div>
        </section>

        <section id="industries" className="section section-dark industries-section">
          <div className="container industries-grid">
            <div className="industries-visual"><Image src="/images/kpms-field-inspection-v2.png" alt="Nigerian field technician inspecting an outdoor electrical installation" fill sizes="(max-width: 900px) 100vw, 44vw" /></div>
            <div><p className="eyebrow eyebrow-light"><span /> Industries we serve</p><h2>Support shaped around the way your property works.</h2><p className="section-intro">Different facilities have different pressures. We provide maintenance support for the places where people live, work, learn, recover and gather.</p><div className="industry-list">{industries.map((industry, index) => { const Icon = industryIcons[index]; return <div key={industry}><Icon aria-hidden="true" /><span>{industry}</span></div>; })}</div></div>
          </div>
        </section>

        <section className="section why-section">
          <div className="container">
            <div className="section-heading split-heading"><div><p className="eyebrow"><span /> Why Kan Powers</p><h2>Built around reliability, care and accountability.</h2></div><p>Our approach is simple: understand the issue, recommend practical work, carry it out safely and communicate clearly.</p></div>
            <div className="strength-grid">{strengths.map((strength, index) => <article key={strength.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{strength.title}</h3><p>{strength.description}</p></article>)}</div>
          </div>
        </section>

        <section id="reporting" className="section reporting-section">
          <div className="container reporting-shell">
            <div className="reporting-header"><div><p className="eyebrow eyebrow-light"><span /> Illustrative reporting preview</p><h2>Sample estate maintenance reporting</h2></div><p>This example shows how Kan Powers Ventures can organise maintenance activity into a clear management view. Figures are illustrative and are not live client data.</p></div>
            <div className="metrics-grid">{reportingMetrics.map((metric) => <article key={metric.label}><div><span>{metric.value}%</span><small>{metric.status}</small></div><p>{metric.label}</p><div className="metric-track"><span style={{ width: `${metric.value}%` }} /></div></article>)}</div>
            <div className="reporting-detail">
              <div><h3>Infrastructure overview</h3><ul><li><span className="status-dot good" />Streetlights <strong>Operational</strong></li><li><span className="status-dot good" />Water pumps <strong>Operational</strong></li><li><span className="status-dot attention" />Drainage system <strong>Attention</strong></li><li><span className="status-dot attention" />Water treatment <strong>Service due</strong></li></ul></div>
              <div className="priority-card"><ClipboardCheck aria-hidden="true" /><div><p className="priority-label">Example management priorities</p><h3>Turn observations into planned action.</h3><p>Schedule drainage cleaning before the rainy season and service the water-treatment system within the recommended period.</p></div></div>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-grid">
            <div className="contact-copy"><p className="eyebrow"><span /> Start with a free inspection</p><h2>Tell us what your property needs.</h2><p>{inspectionOffer.detail} Describe the maintenance issue and we will contact you using your preferred method.</p>
              <div className="contact-options"><a href={whatsappHref()} target="_blank" rel="noreferrer"><span className="contact-icon">WA</span><span><small>WhatsApp</small><strong>{company.primaryPhone}</strong></span></a>{company.phones.map((phone) => <a href={phone.href} key={phone.display}><Phone aria-hidden="true" /><span><small>Call us</small><strong>{phone.display}</strong></span></a>)}<a href={`mailto:${company.email}`}><Mail aria-hidden="true" /><span><small>Email</small><strong>{company.email}</strong></span></a><div><MapPin aria-hidden="true" /><span><small>Service coverage</small><strong>{company.location}</strong></span></div></div>
            </div>
            <div id="quote" className="quote-panel"><div className="quote-heading"><Wrench aria-hidden="true" /><div><p className="eyebrow">First inspection free</p><h2>Book your inspection</h2></div></div><QuoteForm /></div>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-grid"><div><a className="wordmark footer-wordmark" href="#top" aria-label="Kan Powers Ventures home"><Image className="brand-icon" src="/brand/kan-powers-ventures-icon-web.png" alt="" width={52} height={40} /><Image className="brand-wordmark" src="/brand/kan-powers-ventures-wordmark-web.png" alt="" width={217} height={40} /></a><p>Reliable maintenance. Professional service. Lasting results.</p></div><div><h2>Explore</h2><a href="#services">Services</a><a href="#about">About</a><a href="#industries">Industries</a><a href="#reporting">Sample reporting</a></div><div><h2>Contact</h2><a href={company.phones[0].href}>{company.phones[0].display}</a><a href={company.phones[1].href}>{company.phones[1].display}</a><a href={`mailto:${company.email}`}>{company.email}</a><a href={company.instagramUrl} target="_blank" rel="noreferrer" aria-label="Kan Powers Ventures on Instagram">Instagram</a></div><div className="footer-action"><h2>Your first inspection is free</h2><a className="button" href="#quote">Book free inspection <ArrowRight aria-hidden="true" /></a><a href={whatsappHref()} target="_blank" rel="noreferrer">Or chat on WhatsApp</a></div></div><div className="container footer-bottom"><p>© {new Date().getFullYear()} Kan Powers Ventures.</p><p>{company.location}</p></div></footer>
      <div className="mobile-contact-bar"><a href={company.phones[0].href}><Phone aria-hidden="true" /> Call</a><a href={whatsappHref()} target="_blank" rel="noreferrer">WhatsApp</a><a href="#quote">Free inspection</a></div>
    </>
  );
}
