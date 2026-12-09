import Image from "next/image";
import Script from "next/script";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Fan,
  Gauge,
  Hammer,
  HeartPulse,
  Hotel,
  Landmark,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  School,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
  Wrench,
  Zap,
} from "lucide-react";
import { MobileMenu } from "@/components/MobileMenu";
import { QuoteForm } from "@/components/QuoteForm";
import {
  company,
  contractPlans,
  industries,
  inspectionOffer,
  paymentOptions,
  processSteps,
  propertyTiers,
  services,
  trustPillars,
  whatsappHref,
} from "@/data/company";
import { siteConfig } from "@/lib/site";

const serviceIcons = [Zap, Gauge, Sun, Fan, Hammer, ClipboardCheck];
const industryIcons = [
  Building2,
  Landmark,
  Sparkles,
  Hotel,
  HeartPulse,
  School,
  ShieldCheck,
  ShoppingBag,
];

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    name: company.name,
    legalName: `${company.parentCompany} (${company.rcNumber})`,
    "@id": `${siteConfig.url}/#business`,
    url: siteConfig.url,
    description: company.description,
    email: company.email,
    telephone: company.primaryPhone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "180 B. G. Bassey Avenue, Ewet Housing Estate",
      addressLocality: "Uyo",
      addressRegion: "Akwa Ibom State",
      addressCountry: "NG",
    },
    areaServed: [
      { "@type": "City", name: "Uyo" },
      { "@type": "State", name: "Akwa Ibom State" },
    ],
    image: `${siteConfig.url}/opengraph-image`,
    logo: `${siteConfig.url}/brand/kan-powers-ventures-icon-web.png`,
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

      <header className="sticky top-0 z-50 border-b border-[#D4A017]/25 bg-[#0B2545]/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center gap-6 px-4 sm:px-6">
          <a
            href="#top"
            aria-label="Kan Powers Property Maintenance Agency home"
            className="flex shrink-0 items-center gap-3"
          >
            <span className="kp-chamfer flex h-11 w-12 items-center justify-center bg-white p-1.5 shadow-sm">
              <Image
                src="/brand/kan-powers-ventures-icon-web.png"
                alt=""
                width={38}
                height={30}
                priority
                className="h-7 w-auto object-contain"
              />
            </span>
            <span className="leading-tight">
              <span className="block font-[var(--font-montserrat)] text-base font-extrabold tracking-tight text-white sm:text-lg">
                KAN POWERS
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4A017]">
                Property Maintenance Agency
              </span>
            </span>
          </a>

          <nav className="ml-auto hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            <a href="#services" className="text-sm font-semibold text-white/90 transition hover:text-[#D4A017]">
              Services
            </a>
            <a href="#contracts" className="text-sm font-semibold text-white/90 transition hover:text-[#D4A017]">
              Contracts
            </a>
            <a href="#why-us" className="text-sm font-semibold text-white/90 transition hover:text-[#D4A017]">
              Why Us
            </a>
            <a href="#process" className="text-sm font-semibold text-white/90 transition hover:text-[#D4A017]">
              Process
            </a>
            <a href="#contact" className="text-sm font-semibold text-white/90 transition hover:text-[#D4A017]">
              Contact
            </a>
          </nav>

          <a
            href="#quote"
            className="kp-chamfer hidden min-h-11 shrink-0 items-center justify-center bg-[#D4A017] px-5 py-2.5 text-sm font-bold text-[#0B2545] transition hover:-translate-y-0.5 hover:bg-[#E2B02B] lg:inline-flex"
          >
            Book Site Inspection
          </a>

          <MobileMenu />
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="kp-grid-pattern relative overflow-hidden bg-[#0B2545] py-14 text-white sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
            <div>
              <div className="mb-5 inline-flex flex-wrap items-center gap-2 border border-[#D4A017]/50 bg-[#13315C] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#D4A017]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>CAC Registered ({company.rcNumber}) · Uyo, Akwa Ibom</span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[54px]">
                Multi-Trade Technical &amp; Property Maintenance in{" "}
                <span className="text-[#D4A017]">Uyo.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Reliable electrical wiring, generator servicing, solar &amp; inverter setups, HVAC
                cooling, custom metal fabrication, and scheduled facility maintenance for homes,
                estates, studios, and commercial properties.
              </p>

              <p className="mt-3 text-sm font-semibold text-[#D4A017]">
                {inspectionOffer.short} — itemized quotation before any work begins.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#quote"
                  className="kp-chamfer inline-flex min-h-13 items-center justify-center gap-2 bg-[#D4A017] px-6 py-3.5 text-sm font-bold text-[#0B2545] transition hover:-translate-y-0.5 hover:bg-[#E2B02B]"
                >
                  Book a Site Inspection <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noreferrer"
                  className="kp-chamfer inline-flex min-h-13 items-center justify-center gap-2 border border-white/35 bg-[#13315C]/80 px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#D4A017] hover:text-[#D4A017]"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp: {company.primaryPhone}
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
                <a
                  href={company.phones[1].href}
                  className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-[#D4A017]"
                >
                  <Phone className="h-4 w-4 text-[#D4A017]" aria-hidden="true" />
                  Call {company.phones[1].display}
                </a>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4A017]">
                  {company.slogan}
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="kp-chamfer-lg relative aspect-[4/4.5] min-h-[380px] w-full overflow-hidden border-2 border-[#D4A017] bg-[#071A33] shadow-2xl">
                <Image
                  src="/images/kpms-electrical-maintenance-v2.png"
                  alt="Kan Powers technician inspecting an electrical distribution panel"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2545]/85 via-transparent to-transparent" />

                <div className="kp-chamfer absolute bottom-4 left-4 right-4 flex items-center gap-3.5 border-l-4 border-[#D4A017] bg-white p-4 text-[#0B2545] shadow-lg">
                  <div className="grid h-10 w-10 shrink-0 place-items-center bg-[#0B2545] text-[#D4A017]">
                    <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="block text-sm font-bold">
                      Subsidiary of {company.parentCompany}
                    </strong>
                    <span className="block text-xs text-[#526275]">
                      {company.rcNumber} · {company.shortAddress}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gold Trust Bar */}
        <div className="bg-[#D4A017] text-[#0B2545]">
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#0B2545]/15 px-4 py-3 text-center text-xs font-extrabold uppercase tracking-[0.14em] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <div className="py-1.5">CAC Registered · {company.rcNumber}</div>
            <div className="py-1.5">Free Initial Inspection</div>
            <div className="py-1.5">Itemized Quotations</div>
            <div className="py-1.5">Ewet Housing Estate, Uyo</div>
          </div>
        </div>

        {/* Core Services Grid */}
        <section id="services" className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#7D5A00]">
                  <span className="h-0.5 w-7 bg-[#D4A017]" />
                  Core Technical Services
                </p>
                <h2 className="text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
                  Six specialized trades under one accountable agency.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#526275] sm:text-base">
                From emergency fault troubleshooting to full installations and metal fabrication,
                every job is scoped clearly and executed safely.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => {
                const Icon = serviceIcons[index];
                return (
                  <article
                    key={service.title}
                    className="flex flex-col overflow-hidden border border-[#DCE3EC] bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#0B2545] hover:shadow-xl"
                  >
                    <div className="flex items-center justify-between bg-[#0B2545] px-6 py-4 text-white">
                      <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center bg-[#D4A017] text-[#0B2545]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D4A017]">
                          Service 0{index + 1}
                        </span>
                      </div>
                      <span className="h-2 w-2 bg-[#D4A017]" />
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-bold text-[#0B2545]">{service.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#526275]">
                        {service.description}
                      </p>

                      <ul className="my-6 space-y-2.5 border-t border-[#DCE3EC] pt-5 text-sm text-[#243447]">
                        {service.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A017]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto flex items-center justify-between border-t border-[#DCE3EC] pt-4">
                        <a
                          href="#quote"
                          className="text-xs font-extrabold uppercase tracking-wider text-[#0B2545] transition hover:text-[#7D5A00]"
                        >
                          Request Inspection
                        </a>
                        <a
                          href={whatsappHref(service.title)}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Request quote for ${service.title} on WhatsApp`}
                          className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#7D5A00] transition hover:text-[#0B2545]"
                        >
                          Request Quote <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Maintenance Contracts Banner */}
        <section id="contracts" className="kp-grid-pattern bg-[#0B2545] py-16 text-white sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#D4A017]">
                  <span className="h-0.5 w-7 bg-[#D4A017]" />
                  3, 6 &amp; 12-Month Maintenance Contracts
                </p>
                <h2 className="max-w-2xl text-3xl font-extrabold text-white sm:text-4xl">
                  Stop waiting for breakdowns. Put your property maintenance on autopilot.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-slate-300">
                Scheduled preventive care for homes, studios, offices, and commercial estates in
                Uyo — covering electricals, AC, generators, solar, painting/POP, and plumbing upkeep.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {contractPlans.map((plan) => (
                <article
                  key={plan.duration}
                  className={`relative flex flex-col border p-7 ${
                    plan.highlighted
                      ? "border-[#D4A017] bg-[#13315C] shadow-2xl"
                      : "border-white/20 bg-[#071A33]/90"
                  }`}
                >
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D4A017]">
                      {plan.duration}
                    </span>
                    <span
                      className={`px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
                        plan.highlighted
                          ? "bg-[#D4A017] text-[#0B2545]"
                          : "border border-[#D4A017]/50 text-[#D4A017]"
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white">{plan.name}</h3>

                  <ul className="my-6 space-y-3 border-t border-white/15 pt-5 text-sm text-slate-200">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A017]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={whatsappHref(`${plan.duration} (${plan.name})`)}
                    target="_blank"
                    rel="noreferrer"
                    className={`kp-chamfer mt-auto inline-flex min-h-12 items-center justify-center gap-2 px-5 py-3 text-sm font-bold transition ${
                      plan.highlighted
                        ? "bg-[#D4A017] text-[#0B2545] hover:bg-[#E2B02B]"
                        : "border border-[#D4A017] text-[#D4A017] hover:bg-[#D4A017] hover:text-[#0B2545]"
                    }`}
                  >
                    Enquire About {plan.duration} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>

            {/* Property Tiers & Payment Options */}
            <div className="mt-8 grid gap-6 border border-white/15 bg-white p-6 text-[#0B2545] sm:p-8 lg:grid-cols-[1.35fr_0.65fr]">
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#7D5A00]">
                  Property Tiers Covered
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {propertyTiers.map((item) => (
                    <div key={item.tier} className="border-l-2 border-[#D4A017] pl-3.5">
                      <strong className="block text-sm font-bold text-[#0B2545]">{item.tier}</strong>
                      <span className="mt-1 block text-xs leading-relaxed text-[#526275]">
                        {item.scope}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#DCE3EC] pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#7D5A00]">
                  Flexible Payment Options
                </h3>
                <ul className="mt-3 space-y-2 text-sm font-semibold text-[#0B2545]">
                  {paymentOptions.map((option) => (
                    <li key={option} className="flex items-center gap-2">
                      <Award className="h-4 w-4 shrink-0 text-[#D4A017]" aria-hidden="true" />
                      <span>{option}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us & Industries */}
        <section id="why-us" className="bg-[#F4F7FA] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <p className="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#7D5A00]">
                  <span className="h-0.5 w-7 bg-[#D4A017]" />
                  Why Choose Kan Powers
                </p>
                <h2 className="text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
                  Built on accountability, technical range, and local Uyo trust.
                </h2>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {trustPillars.map((pillar, index) => (
                    <article
                      key={pillar.title}
                      className="border border-[#DCE3EC] bg-white p-5 shadow-sm"
                    >
                      <span className="text-xs font-extrabold tracking-[0.14em] text-[#7D5A00]">
                        0{index + 1}
                      </span>
                      <h3 className="mt-2 text-base font-bold text-[#0B2545]">{pillar.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#526275]">
                        {pillar.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="kp-chamfer-lg relative aspect-[16/11] w-full overflow-hidden border-2 border-[#0B2545] bg-[#0B2545] shadow-xl">
                  <Image
                    src="/images/kpms-field-inspection-v2.png"
                    alt="Field engineer inspecting an outdoor electrical installation in Uyo"
                    fill
                    sizes="(max-width: 1024px) 100vw, 44vw"
                    className="object-cover"
                  />
                </div>

                <div className="border border-[#DCE3EC] bg-white p-6">
                  <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#0B2545]">
                    Facilities &amp; Sectors We Serve Across Uyo
                  </h3>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {industries.map((industry, index) => {
                      const Icon = industryIcons[index];
                      return (
                        <div
                          key={industry}
                          className="flex items-center gap-2.5 text-sm font-semibold text-[#243447]"
                        >
                          <Icon className="h-4 w-4 shrink-0 text-[#D4A017]" aria-hidden="true" />
                          <span>{industry}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Inspection & Quotation Process */}
        <section id="process" className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <p className="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#7D5A00]">
                <span className="h-0.5 w-7 bg-[#D4A017]" />
                How We Work
              </p>
              <h2 className="text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
                Free site inspection to itemized quote — zero guesswork.
              </h2>
            </div>

            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="relative border border-[#DCE3EC] bg-[#F4F7FA] p-6"
                >
                  <span className="kp-chamfer inline-flex h-11 w-11 items-center justify-center bg-[#0B2545] text-sm font-extrabold text-[#D4A017]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#0B2545]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526275]">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contact & Quote Request */}
        <section id="contact" className="bg-[#F4F7FA] py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div className="lg:sticky lg:top-28">
              <p className="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#7D5A00]">
                <span className="h-0.5 w-7 bg-[#D4A017]" />
                Contact &amp; Dispatch
              </p>
              <h2 className="text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
                Book your free initial property inspection.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#526275]">
                Reach our Uyo technical team directly on WhatsApp or phone, or send your property
                details using the form.
              </p>

              <div className="mt-7 divide-y divide-[#DCE3EC] border-y border-[#DCE3EC]">
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 py-4 transition hover:bg-white/70"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center bg-[#0B2545] text-[#D4A017]">
                    <MessageSquare className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#526275]">
                      WhatsApp Enquiry
                    </span>
                    <strong className="text-sm font-bold text-[#0B2545]">
                      {company.primaryPhone}
                    </strong>
                  </span>
                </a>

                {company.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="flex items-center gap-4 py-4 transition hover:bg-white/70"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center bg-[#0B2545] text-[#D4A017]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#526275]">
                        Call {phone.label}
                      </span>
                      <strong className="text-sm font-bold text-[#0B2545]">{phone.display}</strong>
                    </span>
                  </a>
                ))}

                <a
                  href={`mailto:${company.email}`}
                  className="flex items-center gap-4 py-4 transition hover:bg-white/70"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center bg-[#0B2545] text-[#D4A017]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#526275]">
                      Email
                    </span>
                    <strong className="text-sm font-bold text-[#0B2545]">{company.email}</strong>
                  </span>
                </a>

                <div className="flex items-center gap-4 py-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center bg-[#0B2545] text-[#D4A017]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#526275]">
                      Office &amp; Service Area
                    </span>
                    <strong className="text-sm font-bold text-[#0B2545]">{company.address}</strong>
                  </span>
                </div>
              </div>
            </div>

            <div
              id="quote"
              className="overflow-hidden border border-[#DCE3EC] bg-white shadow-xl"
            >
              <div className="flex items-center gap-4 bg-[#0B2545] px-6 py-5 text-white sm:px-8">
                <span className="grid h-11 w-11 shrink-0 place-items-center bg-[#D4A017] text-[#0B2545]">
                  <Wrench className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#D4A017]">
                    Free Initial Inspection
                  </p>
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    Request Inspection or Quote
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <QuoteForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#071A33] pb-24 pt-14 text-white lg:pb-12">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.9fr_1fr]">
          <div>
            <a
              href="#top"
              aria-label="Kan Powers Property Maintenance Agency home"
              className="inline-flex items-center gap-3"
            >
              <span className="kp-chamfer flex h-11 w-12 items-center justify-center bg-white p-1.5">
                <Image
                  src="/brand/kan-powers-ventures-icon-web.png"
                  alt=""
                  width={38}
                  height={30}
                  className="h-7 w-auto object-contain"
                />
              </span>
              <span>
                <span className="block font-[var(--font-montserrat)] text-base font-extrabold text-white">
                  KAN POWERS
                </span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4A017]">
                  Property Maintenance Agency
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-300">
              A Subsidiary of {company.parentCompany} · {company.rcNumber}. {company.slogan}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <h2 className="mb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#D4A017]">
              Explore
            </h2>
            <a href="#services" className="text-slate-300 transition hover:text-white">
              Services
            </a>
            <a href="#contracts" className="text-slate-300 transition hover:text-white">
              Maintenance Contracts
            </a>
            <a href="#why-us" className="text-slate-300 transition hover:text-white">
              Why Choose Us
            </a>
            <a href="#process" className="text-slate-300 transition hover:text-white">
              Inspection Process
            </a>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <h2 className="mb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#D4A017]">
              Contact
            </h2>
            <a href={company.phones[0].href} className="text-slate-300 transition hover:text-white">
              WhatsApp: {company.phones[0].display}
            </a>
            <a href={company.phones[1].href} className="text-slate-300 transition hover:text-white">
              Phone: {company.phones[1].display}
            </a>
            <a href={`mailto:${company.email}`} className="text-slate-300 transition hover:text-white">
              {company.email}
            </a>
            <a
              href={company.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 transition hover:text-white"
            >
              Instagram
            </a>
          </div>

          <div className="flex flex-col items-start gap-3">
            <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D4A017]">
              Book Today
            </h2>
            <a
              href="#quote"
              className="kp-chamfer inline-flex min-h-11 items-center justify-center gap-2 bg-[#D4A017] px-5 py-2.5 text-sm font-bold text-[#0B2545] transition hover:bg-[#E2B02B]"
            >
              Book Site Inspection <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-slate-300 underline transition hover:text-[#D4A017]"
            >
              Or chat directly on WhatsApp
            </a>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-6xl flex-col justify-between gap-3 border-t border-white/15 px-4 pt-6 text-xs text-slate-400 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {company.name} ({company.parentCompany} ·{" "}
            {company.rcNumber}).
          </p>
          <p>{company.shortAddress}</p>
        </div>
      </footer>

      {/* Mobile Sticky Contact Bar */}
      <div className="fixed bottom-2.5 left-2.5 right-2.5 z-40 grid min-h-13 grid-cols-[0.7fr_1fr_1.1fr] overflow-hidden rounded border border-[#D4A017]/50 bg-[#0B2545] shadow-2xl lg:hidden">
        <a
          href={company.phones[1].href}
          className="flex items-center justify-center gap-1.5 text-xs font-bold text-white"
        >
          <Phone className="h-3.5 w-3.5 text-[#D4A017]" aria-hidden="true" /> Call
        </a>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 border-l border-white/15 text-xs font-bold text-white"
        >
          <MessageSquare className="h-3.5 w-3.5 text-[#D4A017]" aria-hidden="true" /> WhatsApp
        </a>
        <a
          href="#quote"
          className="flex items-center justify-center bg-[#D4A017] text-xs font-extrabold text-[#0B2545]"
        >
          Free Inspection
        </a>
      </div>
    </>
  );
}
