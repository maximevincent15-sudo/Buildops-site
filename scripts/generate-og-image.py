"""
Génère og-image.jpg (1200 × 630), l'image affichée quand on partage firovia.fr
(LinkedIn, WhatsApp, Slack, mails…). JPEG pour rester sous 300 Ko (limite
de WhatsApp) ; og-image.png est gardé, même image, pour les anciens liens.

Source : scripts/og-image.html (polices du site, capture du compte de démo
dans scripts/og-phone.jpg, données fictives). Rendu avec Chrome sans interface.

Usage : python3 scripts/generate-og-image.py
"""

import os
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "scripts", "og-image.html")
OUT = os.path.join(ROOT, "og-image.png")
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

subprocess.run(
    [
        CHROME,
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--force-device-scale-factor=1",
        "--window-size=1200,630",
        "--virtual-time-budget=3000",
        f"--screenshot={OUT}",
        "file://" + SRC,
    ],
    check=True,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)
from PIL import Image

JPG = os.path.join(ROOT, "og-image.jpg")
Image.open(OUT).convert("RGB").save(JPG, "JPEG", quality=88, optimize=True, progressive=True)
for f in (OUT, JPG):
    print(f"Image générée : {f} ({os.path.getsize(f) // 1024} Ko)")
