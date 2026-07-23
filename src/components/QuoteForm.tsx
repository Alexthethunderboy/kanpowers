"use client";

import { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { serviceOptions } from "@/data/company";

export function QuoteForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const lines = [
      "Hello Kan Powers Ventures, I would like to arrange my free first inspection.",
      "",
      `Name: ${data.get("name")}`,
      `Phone / WhatsApp: ${data.get("phone")}`,
      `Email: ${data.get("email") || "Not provided"}`,
      `Service: ${data.get("service")}`,
      `Property type: ${data.get("property_type")}`,
      `Location: ${data.get("location")}`,
      `Preferred contact: ${data.get("preferred_contact")}`,
      "",
      "Work description:",
      String(data.get("message")),
    ];
    window.open(`https://wa.me/2349044047895?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  }

  return <form className="quote-form" onSubmit={handleSubmit} noValidate={false}>
    <div className="form-row"><label>Full name<input name="name" type="text" autoComplete="name" required minLength={2} maxLength={80} placeholder="Your name" /></label><label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" required pattern="[+0-9][0-9 ()-]{7,19}" placeholder="e.g. +234 800 000 0000" /></label></div>
    <div className="form-row"><label>Email <span>(optional)</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label><label>Service needed<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{serviceOptions.map((service) => <option key={service} value={service}>{service}</option>)}<option>Emergency maintenance</option><option>Other / not sure</option></select></label></div>
    <div className="form-row"><label>Property type<select name="property_type" required defaultValue=""><option value="" disabled>Select property type</option><option>Residential estate or home</option><option>Office or commercial building</option><option>Healthcare facility</option><option>Hotel or hospitality facility</option><option>School or institution</option><option>Religious centre</option><option>Other</option></select></label><label>Location<input name="location" type="text" required minLength={2} maxLength={100} placeholder="Town / area" /></label></div>
    <label>Describe the work<textarea name="message" required minLength={10} maxLength={1500} rows={5} placeholder="Tell us what needs attention, when it started and any useful details." /></label>
    <fieldset><legend>Preferred contact method</legend><div className="radio-row"><label><input type="radio" name="preferred_contact" value="WhatsApp" defaultChecked /> WhatsApp</label><label><input type="radio" name="preferred_contact" value="Phone" /> Phone</label><label><input type="radio" name="preferred_contact" value="Email" /> Email</label></div></fieldset>
    <label className="consent"><input type="checkbox" name="consent" required /> <span>I agree that Kan Powers Ventures may use these details to respond to my enquiry.</span></label>
    <button className="button submit-button" type="submit">Request my free inspection <ArrowUpRight aria-hidden="true" /></button>
    <p className="form-disclaimer">Your first inspection has no inspection fee. Recommended maintenance or repair work is quoted separately. Your enquiry will open in WhatsApp for you to review and send; it does not confirm a booking time.</p>
  </form>;
}
