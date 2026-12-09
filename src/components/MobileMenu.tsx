"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Services", "#services"],
  ["Contracts", "#contracts"],
  ["Why Us", "#why-us"],
  ["Process", "#process"],
  ["Contact", "#contact"],
] as const;

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    function handlePointerDown(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative ml-auto lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((prev) => !prev)}
        className="grid h-11 w-11 place-items-center rounded border border-white/25 bg-[#13315C] text-white transition hover:border-[#D4A017] hover:text-[#D4A017]"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="kp-chamfer absolute right-0 top-14 z-50 flex w-[min(310px,calc(100vw-32px))] flex-col gap-1 border border-[#DCE3EC] bg-white p-4 text-[#0B2545] shadow-2xl"
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center rounded px-3 text-sm font-semibold transition hover:bg-[#F4F7FA] hover:text-[#0B2545]"
            >
              {label}
            </a>
          ))}
          <a
            href="#quote"
            onClick={() => setOpen(false)}
            className="kp-chamfer mt-2 flex min-h-11 items-center justify-center bg-[#D4A017] px-4 py-2.5 text-sm font-bold text-[#0B2545] transition hover:bg-[#E2B02B]"
          >
            Book Site Inspection
          </a>
        </nav>
      )}
    </div>
  );
}
