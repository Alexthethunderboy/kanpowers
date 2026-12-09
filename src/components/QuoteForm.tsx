"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2, ChevronDown, RotateCcw } from "lucide-react";
import { serviceOptions, whatsappMessageHref } from "@/data/company";
import { appendRef, readCampaignRef } from "@/lib/campaign-ref";

export function QuoteForm({ defaultService = "" }: { defaultService?: string }) {
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const lines = [
      "Hello Kan Powers Property Maintenance Agency, I would like to book a site inspection / request a quote.",
      "",
      `Name: ${data.get("name")}`,
      `Phone / WhatsApp: ${data.get("phone")}`,
      `Service Needed: ${data.get("service")}`,
      `Property Tier: ${data.get("property_tier")}`,
      `Location: ${data.get("location")}`,
      "",
      "Brief Description:",
      String(data.get("message")),
    ];

    const url = whatsappMessageHref(appendRef(lines.join("\n"), readCampaignRef()));
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  if (submittedUrl) {
    return (
      <div className="space-y-5 rounded border border-[#DCE3EC] bg-[#F4F7FA] p-6 text-[#0B2545]">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#9B7108]" aria-hidden="true" />
          <div>
            <h3 className="text-lg font-bold text-[#0B2545]">Your enquiry is ready for WhatsApp</h3>
            <p className="mt-1 text-sm text-[#526275]">
              If WhatsApp did not open automatically, click the button below to review and send your
              inspection request directly.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={submittedUrl}
            target="_blank"
            rel="noreferrer"
            className="kp-chamfer inline-flex min-h-12 items-center justify-center gap-2 bg-[#D4A017] px-5 py-3 text-sm font-bold text-[#0B2545] transition hover:bg-[#E2B02B]"
          >
            Open WhatsApp Enquiry <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setSubmittedUrl(null)}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded border border-[#DCE3EC] bg-white px-4 py-3 text-sm font-semibold text-[#0B2545] transition hover:border-[#0B2545]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Edit or Send Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit} noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-bold uppercase tracking-wide text-[#0B2545]">
          Full Name
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={80}
            placeholder="Your full name"
            className="mt-1.5 block min-h-12 w-full rounded border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-[#0B2545] placeholder:text-[#7A8899] focus:border-[#0B2545] focus:outline-2 focus:outline-[#D4A017]"
          />
        </label>

        <label className="block text-xs font-bold uppercase tracking-wide text-[#0B2545]">
          Phone / WhatsApp
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            pattern="[+0-9][0-9 \\(\\)\\-]{7,19}"
            placeholder="e.g. 0803 000 0000"
            className="mt-1.5 block min-h-12 w-full rounded border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-[#0B2545] placeholder:text-[#7A8899] focus:border-[#0B2545] focus:outline-2 focus:outline-[#D4A017]"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-bold uppercase tracking-wide text-[#0B2545]">
          Service Needed
          <div className="relative mt-1.5">
            <select
              name="service"
              required
              defaultValue={defaultService}
              className="block min-h-12 w-full appearance-none rounded border border-[#CBD5E1] bg-white py-2.5 pl-3.5 pr-10 text-sm font-normal normal-case tracking-normal text-[#0B2545] focus:border-[#0B2545] focus:outline-2 focus:outline-[#D4A017]"
            >
              <option value="" disabled>
                Select a service
              </option>
              {serviceOptions.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
              <option value="3 / 6 / 12-Month Maintenance Contract">
                3 / 6 / 12-Month Maintenance Contract
              </option>
              <option value="Emergency Fault / Repair">Emergency Fault / Repair</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526275]"
              aria-hidden="true"
            />
          </div>
        </label>

        <label className="block text-xs font-bold uppercase tracking-wide text-[#0B2545]">
          Property Tier / Type
          <div className="relative mt-1.5">
            <select
              name="property_tier"
              required
              defaultValue=""
              className="block min-h-12 w-full appearance-none rounded border border-[#CBD5E1] bg-white py-2.5 pl-3.5 pr-10 text-sm font-normal normal-case tracking-normal text-[#0B2545] focus:border-[#0B2545] focus:outline-2 focus:outline-[#D4A017]"
            >
              <option value="" disabled>
                Select property type
              </option>
              <option value="Tier 1: Starter & Residential (1-2 Bed Flat / Small Home)">
                Tier 1: 1–2 Bed Flat / Small Home
              </option>
              <option value="Tier 2: Studios, Offices & Standard 4-5 Bed Duplex">
                Tier 2: Studio, Office &amp; 4–5 Bed Duplex
              </option>
              <option value="Tier 3: Executive Duplex + BQ & Commercial">
                Tier 3: Executive Duplex + BQ &amp; Commercial
              </option>
              <option value="Other / Estate / Industrial">Other / Estate / Industrial</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526275]"
              aria-hidden="true"
            />
          </div>
        </label>
      </div>

      <label className="block text-xs font-bold uppercase tracking-wide text-[#0B2545]">
        Location (Uyo / Akwa Ibom)
        <input
          name="location"
          type="text"
          required
          minLength={2}
          maxLength={100}
          placeholder="e.g. Ewet Housing, Shelter Afrique, Oron Road, Uyo"
          className="mt-1.5 block min-h-12 w-full rounded border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-[#0B2545] placeholder:text-[#7A8899] focus:border-[#0B2545] focus:outline-2 focus:outline-[#D4A017]"
        />
      </label>

      <label className="block text-xs font-bold uppercase tracking-wide text-[#0B2545]">
        Brief Description
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={1500}
          rows={4}
          placeholder="Describe the fault, installation, fabrication requirement, or contract plan you need."
          className="mt-1.5 block min-h-28 w-full resize-y rounded border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-[#0B2545] placeholder:text-[#7A8899] focus:border-[#0B2545] focus:outline-2 focus:outline-[#D4A017]"
        />
      </label>

      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#526275]">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#0B2545]"
        />
        <span>
          I agree that Kan Powers Property Maintenance Agency may use these details to respond to my
          inspection or quote enquiry.
        </span>
      </label>

      <button
        className="kp-chamfer flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 bg-[#D4A017] px-6 py-3.5 text-sm font-bold text-[#0B2545] transition hover:-translate-y-0.5 hover:bg-[#E2B02B]"
        type="submit"
      >
        Book Site Inspection / Request Quote <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>

      <p className="text-center text-xs leading-relaxed text-[#526275]">
        Free initial property inspection in Uyo. Itemized quotation provided before any work
        begins. Submitting opens your prefilled enquiry in WhatsApp.
      </p>
    </form>
  );
}
