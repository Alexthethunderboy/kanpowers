export const company = {
  name: "Kan Powers Ventures",
  description: "First property inspection free for new clients, with reliable maintenance, repairs and preventive facility support across Nigeria.",
  primaryPhone: "+234 904 404 7895",
  phones: [
    { display: "+234 904 404 7895", href: "tel:+2349044047895" },
    { display: "+234 903 364 3351", href: "tel:+2349033643351" },
  ],
  email: "info@kanpowers.com",
  instagram: "KanPowersMaintenance",
  instagramUrl: "https://www.instagram.com/KanPowersMaintenance/",
  location: "Serving clients across Nigeria",
} as const;

export const inspectionOffer = {
  short: "Your first inspection is free",
  detail: "New clients pay no inspection fee for their first property visit. Any recommended work is quoted separately before it begins.",
} as const;

export const services = [
  { title: "Property & facility maintenance", description: "Planned and responsive support that keeps buildings functional, safe and presentable.", items: ["Routine inspections", "Preventive maintenance programmes", "General building repairs"] },
  { title: "Electrical services", description: "Practical electrical support for reliable lighting, power distribution and everyday use.", items: ["Fault detection and repairs", "Lighting maintenance", "Distribution-board maintenance"] },
  { title: "Plumbing & water systems", description: "Find and resolve water, pipe and drainage problems before they cause wider damage.", items: ["Pipe and leak repairs", "Water-system maintenance", "Drainage and sewage repairs"] },
  { title: "Generator & backup power", description: "Preventive attention and troubleshooting to help backup-power systems remain dependable.", items: ["Generator servicing", "Troubleshooting and repairs", "Fuel-system inspection"] },
  { title: "Air conditioning & HVAC", description: "Installation and maintenance support for comfortable, dependable indoor environments.", items: ["AC installation", "Servicing and repairs", "Preventive HVAC maintenance"] },
  { title: "Repairs & renovations", description: "Targeted improvement work that restores appearance, usability and property value.", items: ["Painting and finishing", "Ceiling and flooring repairs", "Interior and exterior renovations"] },
] as const;

export const processSteps = [
  { title: "Share the need", description: "Call, message or send the form with the issue, property type and location." },
  { title: "Free first inspection", description: "We review the request and, when a visit is needed, arrange your first property inspection at no charge." },
  { title: "Quote & schedule", description: "You receive the proposed scope, pricing and an agreed time for the work." },
  { title: "Service & follow-up", description: "The work is carried out, checked and communicated clearly through completion." },
] as const;

export const industries = ["Residential estates", "Hospitals & healthcare", "Corporate offices", "Hotels & hospitality", "Educational institutions", "Religious centres", "Retail facilities", "Commercial buildings"] as const;

export const strengths = [
  { title: "Responsive support", description: "Clear contact routes and practical attention when a maintenance need arises." },
  { title: "Skilled workmanship", description: "The right technical care for electrical, plumbing, generator, HVAC and building work." },
  { title: "Preventive thinking", description: "Planned care that identifies needs early and helps reduce avoidable disruption." },
  { title: "Safety first", description: "Responsible working practices that protect people, property and the work environment." },
  { title: "Quality checks", description: "Careful execution and follow-up rather than simply leaving when the repair is done." },
  { title: "Practical value", description: "Cost-conscious recommendations focused on what the property genuinely needs." },
] as const;

export const reportingMetrics = [
  { label: "Maintenance completion", value: 96, status: "Excellent" },
  { label: "Fault resolution", value: 92, status: "Excellent" },
  { label: "Resident satisfaction", value: 94, status: "Excellent" },
  { label: "Preventive maintenance", value: 98, status: "Excellent" },
] as const;

export const serviceOptions = services.map((service) => service.title);

export function whatsappHref(service?: string) {
  const detail = service ? ` about ${service}` : "";
  return `https://wa.me/2349044047895?text=${encodeURIComponent(`Hello Kan Powers Ventures, I would like to make a maintenance enquiry${detail} and arrange my free first inspection.`)}`;
}
