// Campaign source codes (e.g. ?ref=IG-GEN) travel into the WhatsApp enquiry so
// each lead can be traced to the ad, flyer or post that produced it.
const STORAGE_KEY = "kp_ref";
const REF_PATTERN = /^[A-Z0-9][A-Z0-9-]{1,23}$/;

export function sanitizeRef(value: string | null | undefined) {
  const ref = value?.trim().toUpperCase();
  return ref && REF_PATTERN.test(ref) ? ref : null;
}

/** Reads ?ref from the URL (persisting it for the session) or the stored value. */
export function readCampaignRef() {
  if (typeof window === "undefined") return null;
  try {
    const fromUrl = sanitizeRef(new URLSearchParams(window.location.search).get("ref"));
    if (fromUrl) {
      sessionStorage.setItem(STORAGE_KEY, fromUrl);
      return fromUrl;
    }
    return sanitizeRef(sessionStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function appendRef(message: string, ref: string | null) {
  return ref && !message.includes("Ref: ") ? `${message}\n\nRef: ${ref}` : message;
}
