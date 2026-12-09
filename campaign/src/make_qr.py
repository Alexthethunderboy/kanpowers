"""Generate the WhatsApp QR codes used on print flyers.

Run with a Python that has `segno` installed:
    python -m pip install segno
    python campaign/src/make_qr.py
"""
from pathlib import Path
from urllib.parse import quote

import segno

WHATSAPP = "2349044047895"
OUT = Path(__file__).resolve().parent.parent / "assets" / "qr"

CODES = {
    "FLY-SVC": "Hi Kan Powers, I want a free inspection.",
    "FLY-PLAN": "Hi Kan Powers, I want a maintenance plan.",
    "FLY-TIER": "Hi Kan Powers, which tier fits my property?",
}

OUT.mkdir(parents=True, exist_ok=True)
for ref, message in CODES.items():
    url = f"https://wa.me/{WHATSAPP}?text={quote(f'{message} Ref: {ref}')}"
    qr = segno.make(url, error="m")
    qr.save(OUT / f"{ref}.svg", scale=10, border=2, dark="#0B2545", light="#FFFFFF", xmldecl=False, svgns=True, omitsize=True)
    print(ref, qr.designator, url)
