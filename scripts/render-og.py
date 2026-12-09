#!/usr/bin/env python3
"""Render assets/og.png at 1200x630. Geometric brand mark only — no photos."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
BG = (20, 15, 10)
GOLD = (224, 177, 90)
CREAM = (244, 236, 222)
MUTED = (185, 169, 144)

SERIF_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
SANS_BOLD = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"
SANS = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"


def main() -> None:
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)
    draw.rectangle((0, 0, 16, H), fill=GOLD)
    draw.line((72, 72, 760, 72), fill=GOLD, width=3)
    # Open arcs: a path home, not a person.
    draw.arc((820, 70, 1180, 560), start=110, end=250, fill=GOLD, width=8)
    draw.arc((890, 140, 1140, 500), start=110, end=250, fill=GOLD, width=3)

    eyebrow = ImageFont.truetype(SANS_BOLD, 26)
    title = ImageFont.truetype(SERIF_BOLD, 78)
    title_b = ImageFont.truetype(SERIF, 60)
    detail = ImageFont.truetype(SANS, 28)
    fine = ImageFont.truetype(SANS, 22)

    draw.text((72, 108), "STORIES THAT HEAL", font=eyebrow, fill=GOLD)
    draw.text((72, 180), "Free Luke 15", font=title, fill=CREAM)
    draw.text((72, 278), "guided reflection", font=title_b, fill=CREAM)
    draw.text((72, 400), "Luke 15:11–32", font=detail, fill=MUTED)
    draw.text((72, 444), "Journaling lanes and a practice for today", font=detail, fill=MUTED)
    draw.text((72, 500), "Heart Kit for prayer and small groups", font=detail, fill=GOLD)
    draw.text(
        (72, 568),
        "Spiritual encouragement — not counseling or medical advice",
        font=fine,
        fill=MUTED,
    )

    root = Path(__file__).resolve().parents[1]
    out = root / "assets" / "og.png"
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out, "PNG", optimize=True)
    icon = Image.new("RGB", (32, 32), BG)
    icon_draw = ImageDraw.Draw(icon)
    icon_draw.rectangle((0, 0, 5, 31), fill=GOLD)
    icon_draw.arc((8, 4, 30, 28), start=110, end=250, fill=GOLD, width=2)
    icon.save(root / "assets" / "favicon.png", "PNG")
    icon.save(root / "favicon.ico", sizes=[(32, 32)])
    if img.size != (1200, 630):
        raise SystemExit(f"unexpected size {img.size}")
    print(f"wrote {out} ({out.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
