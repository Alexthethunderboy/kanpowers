import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, MessageSquare, Phone } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { QuoteForm } from "@/components/QuoteForm";
import { company, processSteps, services, whatsappHref } from "@/data/company";

export const metadata: Metadata = {
  title: "Book a Free Property Inspection in Uyo",
  description:
    "Free initial site inspection and an itemized quotation before any work begins. Electrical, generator, solar, AC, metal fabrication and maintenance contracts in Uyo, Akwa Ibom State.",
  alternates: { canonical: "/free-inspection" },
};

// Ad message match: /free-inspection?service=gen swaps the headline and preselects the service.
const variants = {
  default: {
    eyebrow: "Free initial inspection · Uyo",
    headline: "Get your property checked before small faults become big bills.",
    sub: "One accountable team for electrical, generators, solar, AC, metalwork and scheduled upkeep. We inspect free and give you an itemized quote before any work starts.",
    service: "",
    image: "/images/kpms-field-inspection-v3.jpg",
  },
  gen: {
    eyebrow: "Generator servicing · Uyo",
    headline: "Keep your generator running when the grid goes off.",
    sub: "Scheduled oil and filter servicing, fault repairs, fuel-system and changeover checks. Free inspection, itemized quote first.",
    service: services[1].title,
    image: "/images/kpms-field-inspection-v3.jpg",
  },
  ac: {
    eyebrow: "AC servicing · Uyo",
    headline: "Cold air again, before the dry-season heat peaks.",
    sub: "Deep coil cleaning, gas recharging, installation and cooling diagnostics for homes and offices. Free inspection, itemized quote first.",
    service: services[3].title,
    image: "/images/kpms-field-inspection-v3.jpg",
  },
  solar: {
    eyebrow: "Solar & inverter · Uyo",
    headline: "Backup power sized for how you actually live.",
    sub: "Solar array sizing, inverter and battery integration, and health checks on systems you already own. Free inspection, itemized quote first.",
    service: services[2].title,
    image: "/images/kpms-electrical-maintenance-v3.jpg",
  },
  elec: {
    eyebrow: "Electrical wiring · Uyo",
    headline: "Safe wiring, fewer trips, no guesswork.",
    sub: "Fault diagnostics, rewiring, distribution-board and lighting upgrades for homes and commercial buildings. Free inspection, itemized quote first.",
    service: services[0].title,
    image: "/images/kpms-electrical-maintenance-v3.jpg",
  },
  fab: {
    eyebrow: "Metal fabrication · Uyo",
    headline: "Generator houses and metalwork built to last.",
    sub: "Custom generator enclosures, protective cages, gates, railings and weld repairs. Free site visit, itemized quote first.",
    service: services[4].title,
    image: "/images/kpms-field-inspection-v3.jpg",
  },
  contract: {
    eyebrow: "3, 6 & 12-month contracts · Uyo",
    headline: "Stop waiting for breakdowns. Put maintenance on a schedule.",
    sub: "Preventive visits across electrical, AC, generator, solar, plumbing and painting. Save 5% on 6 months, 10% on 12 months.",
    service: "3 / 6 / 12-Month Maintenance Contract",
    image: "/images/kpms-field-inspection-v3.jpg",
  },
} as const;

type VariantKey = keyof typeof variants;

const promises = [
  "Free initial site inspection",
  "Itemized quotation before any work begins",
  `CAC registered · ${company.rcNumber}`,
  "100% upfront, 70/30 or quarterly payment",
];

export default async function FreeInspectionPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { service } = await searchParams;
  const key = (typeof service === "string" && Object.hasOwn(variants, service) ? service : "default") as VariantKey;
  const v = variants[key];

  return (
    <>
      <header className="border-b border-[#D4A017]/25 bg-[#0B2545]">
        <div className="mx-auto flex h-18 max-w-6xl items-center gap-4 px-4 sm:px-6">
          <BrandMark href="/" priority />
          <a
            href={company.phones[1].href}
            aria-label={`Call ${company.phones[1].display}`}
            className="kp-chamfer ml-auto inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 border border-white/30 text-sm font-bold text-white transition hover:border-[#D4A017] hover:text-[#D4A017] sm:px-4"
          >
            <Phone className="h-4 w-4 text-[#D4A017]" aria-hidden="true" />
            <span className="hidden sm:inline">{company.phones[1].display}</span>
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-[#0B2545] text-white">
          <Image
            src={v.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545] via-[#0B2545]/95 to-[#0B2545]/70" />

          <div className="relative mx-auto grid max-w-6xl items-start gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1fr_minmax(0,500px)] lg:py-16">
            <div className="lg:pt-6">
              <p className="mb-4 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#D4A017]">
                <span className="h-0.5 w-7 bg-[#D4A017]" />
                {v.eyebrow}
              </p>
              <h1 className="text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-5xl">
                {v.headline}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {v.sub}
              </p>

              <ul className="mt-7 grid gap-3 text-sm font-semibold sm:grid-cols-2">
                {promises.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A017]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href={whatsappHref(v.service || undefined)}
                target="_blank"
                rel="noreferrer"
                className="kp-chamfer mt-8 hidden min-h-13 items-center justify-center gap-2 border border-white/35 bg-[#13315C]/80 px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#D4A017] hover:text-[#D4A017] lg:inline-flex"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Prefer to chat? WhatsApp {company.primaryPhone}
              </a>
            </div>

            <div id="quote" className="overflow-hidden border border-[#D4A017]/40 bg-white text-[#0B2545] shadow-2xl">
              <div className="bg-[#D4A017] px-6 py-4">
                <p className="text-lg font-extrabold text-[#0B2545]">Book your free inspection</p>
                <p className="text-xs font-semibold text-[#0B2545]/80">
                  Takes 1 minute. Opens WhatsApp with your details filled in.
                </p>
              </div>
              <div className="p-6">
                <QuoteForm defaultService={v.service} />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-2xl font-extrabold sm:text-3xl">What happens after you book</h2>
            <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, index) => (
                <li key={step.title} className="border-t-4 border-[#D4A017] bg-[#F4F7FA] p-5">
                  <span className="text-sm font-extrabold text-[#7D5A00]">0{index + 1}</span>
                  <h3 className="mt-2 text-base font-bold">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#526275]">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-[#F4F7FA] py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-2xl font-extrabold sm:text-3xl">One team for every system in your building</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((item) => (
                <li key={item.title} className="border border-[#DCE3EC] border-l-4 border-l-[#0B2545] bg-white p-5">
                  <h3 className="text-base font-bold">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#526275]">{item.description}</p>
                </li>
              ))}
            </ul>
            <a
              href="#quote"
              className="kp-chamfer mt-10 inline-flex min-h-13 items-center justify-center bg-[#D4A017] px-6 py-3.5 text-sm font-bold text-[#0B2545] transition hover:bg-[#E2B02B]"
            >
              Book my free inspection
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-[#071A33] px-4 pb-24 pt-8 text-center text-xs text-slate-400 lg:pb-8">
        {company.name} · A subsidiary of {company.parentCompany} · {company.rcNumber} · {company.address}
      </footer>

      <a
        href={whatsappHref(v.service || undefined)}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-3 left-3 right-3 z-40 flex min-h-13 items-center justify-center gap-2 rounded bg-[#D4A017] text-sm font-extrabold text-[#0B2545] shadow-2xl lg:hidden"
      >
        <MessageSquare className="h-4 w-4" aria-hidden="true" /> Chat on WhatsApp
      </a>
    </>
  );
}
