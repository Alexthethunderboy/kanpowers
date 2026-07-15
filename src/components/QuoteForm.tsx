"use client";

import { FormEvent, useState } from "react";
import { AlertCircle, CheckCircle2, LoaderCircle } from "lucide-react";
import { company, serviceOptions, whatsappHref } from "@/data/company";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function QuoteForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus("error");
      setMessage("Online form delivery is not configured yet. Please use WhatsApp, phone or email below.");
      return;
    }
    setStatus("submitting");
    setMessage("");
    const data = new FormData(form);
    data.append("access_key", accessKey);
    data.append("subject", "New KPMS maintenance enquiry");
    data.append("from_name", "KPMS website");
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("Delivery failed");
      form.reset();
      setStatus("success");
      setMessage("Thank you. Your enquiry has been sent for review. KPMS will contact you using your preferred method.");
    } catch {
      setStatus("error");
      setMessage("We could not deliver the form. Your entries are still here—please try again or contact KPMS directly.");
    }
  }

  return <form className="quote-form" onSubmit={handleSubmit} noValidate={false}>
    <input type="checkbox" name="botcheck" className="botcheck" tabIndex={-1} autoComplete="off" />
    <div className="form-row"><label>Full name<input name="name" type="text" autoComplete="name" required minLength={2} maxLength={80} placeholder="Your name" /></label><label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" required pattern="[+0-9][0-9 ()-]{7,19}" placeholder="e.g. +234 800 000 0000" /></label></div>
    <div className="form-row"><label>Email <span>(optional)</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label><label>Service needed<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{serviceOptions.map((service) => <option key={service} value={service}>{service}</option>)}<option>Emergency maintenance</option><option>Other / not sure</option></select></label></div>
    <div className="form-row"><label>Property type<select name="property_type" required defaultValue=""><option value="" disabled>Select property type</option><option>Residential estate or home</option><option>Office or commercial building</option><option>Healthcare facility</option><option>Hotel or hospitality facility</option><option>School or institution</option><option>Religious centre</option><option>Other</option></select></label><label>Location<input name="location" type="text" required minLength={2} maxLength={100} placeholder="Town / area" /></label></div>
    <label>Describe the work<textarea name="message" required minLength={10} maxLength={1500} rows={5} placeholder="Tell us what needs attention, when it started and any useful details." /></label>
    <fieldset><legend>Preferred contact method</legend><div className="radio-row"><label><input type="radio" name="preferred_contact" value="WhatsApp" defaultChecked /> WhatsApp</label><label><input type="radio" name="preferred_contact" value="Phone" /> Phone</label><label><input type="radio" name="preferred_contact" value="Email" /> Email</label></div></fieldset>
    <label className="consent"><input type="checkbox" name="consent" required /> <span>I agree that KPMS may use these details to respond to my enquiry.</span></label>
    {status !== "idle" && status !== "submitting" && <div className={`form-message ${status}`} role="status">{status === "success" ? <CheckCircle2 /> : <AlertCircle />}<p>{message}{status === "error" && <> <a href={whatsappHref()} target="_blank" rel="noreferrer">Use WhatsApp</a> or call <a href={company.phones[0].href}>{company.primaryPhone}</a>.</>}</p></div>}
    <button className="button submit-button" type="submit" disabled={status === "submitting"}>{status === "submitting" ? <><LoaderCircle className="spin" /> Sending enquiry…</> : "Send enquiry"}</button>
    <p className="form-disclaimer">Submitting this form starts an enquiry; it does not confirm a booking or service time.</p>
  </form>;
}
