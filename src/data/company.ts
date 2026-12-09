export const company = {
  name: "Kan Powers Property Maintenance Agency",
  shortName: "Kan Powers",
  parentCompany: "Kan Powers Ventures",
  rcNumber: "RC 9633953",
  slogan: "With Powers, yes you Kan.",
  description:
    "Reliable, CAC-registered multi-trade technical maintenance, installation, and metal fabrication contractor serving commercial facilities, estates, and homes in Uyo and across Akwa Ibom State.",
  primaryPhone: "+234 904 404 7895",
  whatsappNumber: "2349044047895",
  phones: [
    { label: "Line 1 · also on WhatsApp", display: "+234 904 404 7895", href: "tel:+2349044047895" },
    { label: "Line 2", display: "+234 903 364 3351", href: "tel:+2349033643351" },
  ],
  email: "info@kanpowers.com",
  instagram: "KanPowersMaintenance",
  instagramUrl: "https://www.instagram.com/KanPowersMaintenance/",
  address: "180 B. G. Bassey Avenue, Ewet Housing Estate, Uyo, Akwa Ibom State",
  shortAddress: "180 B. G. Bassey Avenue, Ewet Housing Estate, Uyo",
  location: "Uyo, Akwa Ibom State, Nigeria",
} as const;

export const inspectionOffer = {
  short: "Book your free initial property inspection",
  detail:
    "New clients receive a free initial site inspection in Uyo with a clear, itemized quotation before any work begins.",
} as const;

export const services = [
  {
    title: "Electrical Wiring & Lighting",
    description:
      "Commercial and residential wiring, lighting installations, fault troubleshooting, and electrical upgrades.",
    items: [
      "Full & partial building wiring",
      "Lighting & distribution-board upgrades",
      "Fault diagnostics & safety repairs",
    ],
  },
  {
    title: "Generator Repairs & Servicing",
    description:
      "Routine maintenance, diagnostics, mechanical/electrical repairs, and preventive maintenance contracts.",
    items: [
      "Scheduled oil & filter servicing",
      "Mechanical & electrical fault repairs",
      "Fuel-system & changeover checks",
    ],
  },
  {
    title: "Solar & Inverter Installations",
    description:
      "Solar panel mounting, inverter setup, battery bank integration, and dependable backup power solutions.",
    items: [
      "Solar array sizing & roof mounting",
      "Inverter & battery bank integration",
      "System health & charge audits",
    ],
  },
  {
    title: "Air-Conditioning (HVAC) Servicing",
    description:
      "AC installation, routine servicing, gas recharging, and cooling system repairs for homes and offices.",
    items: [
      "Split & commercial AC installation",
      "Deep coil cleaning & gas recharging",
      "Compressor & cooling diagnostics",
    ],
  },
  {
    title: "Metal Fabrication",
    description:
      "Custom generator house fabrication and structural/protective metalwork built for durability and security.",
    items: [
      "Custom generator houses & enclosures",
      "Protective cages, gates & railings",
      "Structural steel & weld repairs",
    ],
  },
  {
    title: "Facility Maintenance Contracts",
    description:
      "Scheduled preventive maintenance packages for offices, studios, estates, and commercial properties.",
    items: [
      "3, 6 & 12-month preventive plans",
      "Plumbing, painting, POP & general upkeep",
      "Priority dispatch & facility health audits",
    ],
  },
] as const;

export const contractPlans = [
  {
    duration: "3-Month Plan",
    name: "Quarterly Care",
    badge: "Baseline",
    highlighted: false,
    features: [
      "Scheduled preventive visits",
      "Essential system diagnostics",
      "Priority fault response",
      "Basic technical health reports",
    ],
  },
  {
    duration: "6-Month Plan",
    name: "Semi-Annual Protection",
    badge: "Save 5%",
    highlighted: false,
    features: [
      "6 months of routine preventive care",
      "Save 5% on contract cost",
      "Priority dispatch & fault fixing",
      "Preferred client repair rates",
    ],
  },
  {
    duration: "12-Month Plan",
    name: "Annual Total Peace of Mind",
    badge: "Save 10% · Best Value",
    highlighted: true,
    features: [
      "Year-round scheduled servicing",
      "Save 10% on contract cost",
      "Top-priority emergency response",
      "Complete facility health audits",
    ],
  },
] as const;

export const propertyTiers = [
  {
    tier: "Tier 1: Starter & Residential",
    scope: "1–2 Bed Flats & Small Homes",
  },
  {
    tier: "Tier 2: Studios & 4–5 Bed Duplexes",
    scope: "Studios, Offices & Standard 4–5 Bed Duplexes",
  },
  {
    tier: "Tier 3: Executive & Commercial",
    scope: "Executive 4–5 Bed Duplex + BQ & Commercial Properties",
  },
] as const;

export const paymentOptions = [
  "100% Upfront",
  "70/30 Split",
  "Quarterly Installments Available",
] as const;

export const processSteps = [
  {
    title: "Request Inspection",
    description: "Call, WhatsApp, or submit the form with your location in Uyo and the issue.",
  },
  {
    title: "Free Site Assessment",
    description: "Our technical team inspects your property or equipment at no initial inspection fee.",
  },
  {
    title: "Itemized Quotation",
    description: "You receive a clear, itemized scope, pricing, and timeline before work starts.",
  },
  {
    title: "Execution & Follow-Up",
    description: "Work is completed safely, tested thoroughly, and backed by preventive follow-up.",
  },
] as const;

export const trustPillars = [
  {
    title: "CAC Registered (RC 9633953)",
    description:
      "Operating as Kan Powers Property Maintenance Agency, a subsidiary of CAC-registered Kan Powers Ventures.",
  },
  {
    title: "Multi-Trade Under One Roof",
    description:
      "Electrical, generators, solar/inverters, HVAC, metal fabrication, and general facility upkeep from one accountable team.",
  },
  {
    title: "Free Inspection & Itemized Quotes",
    description:
      "Every engagement starts with a thorough site inspection and transparent itemized pricing before any work begins.",
  },
  {
    title: "Local Uyo & Akwa Ibom Expertise",
    description:
      "Based at Ewet Housing Estate, Uyo — built for fast dispatch across estates, studios, offices, and commercial sites.",
  },
] as const;

export const industries = [
  "Residential estates",
  "Corporate offices",
  "Studios & creative spaces",
  "Hotels & hospitality",
  "Hospitals & healthcare",
  "Educational institutions",
  "Religious centres",
  "Retail & commercial buildings",
] as const;

export const serviceOptions = services.map((service) => service.title);

export function whatsappMessageHref(message: string) {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function whatsappHref(detailText?: string) {
  const detail = detailText ? ` about ${detailText}` : "";
  return whatsappMessageHref(
    `Hello Kan Powers Property Maintenance Agency, I would like to make an enquiry${detail} and book my free initial property inspection.`
  );
}
