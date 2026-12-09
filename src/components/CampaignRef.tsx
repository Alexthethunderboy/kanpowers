"use client";

import { useEffect } from "react";
import { appendRef, readCampaignRef } from "@/lib/campaign-ref";

/** Tags every WhatsApp link on the page with the visitor's campaign ref, if any. */
export function CampaignRef() {
  useEffect(() => {
    const ref = readCampaignRef();
    if (!ref) return;

    document.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]').forEach((link) => {
      const url = new URL(link.href);
      url.searchParams.set("text", appendRef(url.searchParams.get("text") ?? "", ref));
      link.href = url.toString();
    });
  }, []);

  return null;
}
