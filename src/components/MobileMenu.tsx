"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [["Services", "#services"], ["About", "#about"], ["Industries", "#industries"], ["Reporting", "#reporting"], ["Contact", "#contact"]] as const;

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  return <div className="mobile-menu"><button type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>{open && <nav id="mobile-navigation" aria-label="Mobile navigation">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a className="button" href="#quote" onClick={() => setOpen(false)}>Book free inspection</a></nav>}</div>;
}
