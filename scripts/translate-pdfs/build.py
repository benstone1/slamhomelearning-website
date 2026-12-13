"""Build Spanish PDFs from the English originals plus translations/*.json.

Usage: python build.py [<translations json> ...]   (default: all)

Each English text segment is removed from the page and the Spanish text is
drawn in the same place, so logos, pictures, game boards and layout stay as
they are. Output goes to public/worksheets/es/<subject>/<same filename>.pdf.
Segments whose "es" is null or identical to "en" are left as they are.
"""
import json
import sys
from pathlib import Path

import pymupdf

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
SRC = ROOT / "public" / "worksheets"
DEST = SRC / "es"

FONT_DIRS = ["/usr/share/fonts/truetype/liberation", "/usr/share/fonts/truetype/crosextra"]

# Original font -> (family available here, is_serif)
FAMILIES = [
    (("Times", "Georgia", "Cambria"), "Liberation Serif"),
    (("Courier",), "Liberation Mono"),
    (("Aptos", "Calibri", "Chalkboard", "Comic", "Informal", "Jester", "Century"), "Carlito"),
]
DEFAULT_FAMILY = "Liberation Sans"


def family_for(font):
    for keys, fam in FAMILIES:
        if any(k.lower() in font.lower() for k in keys):
            return fam
    return DEFAULT_FAMILY


def font_css():
    files = {
        "Liberation Sans": "LiberationSans",
        "Liberation Serif": "LiberationSerif",
        "Liberation Mono": "LiberationMono",
        "Carlito": "Carlito",
    }
    css = ""
    for fam, stem in files.items():
        for suffix, weight, style in [("Regular", "normal", "normal"), ("Bold", "bold", "normal"),
                                      ("Italic", "normal", "italic"), ("BoldItalic", "bold", "italic")]:
            css += (f"@font-face {{font-family: '{fam}'; src: url({stem}-{suffix}.ttf);"
                    f" font-weight: {weight}; font-style: {style};}}\n")
    return css


ARCHIVE = pymupdf.Archive()
for d in FONT_DIRS:
    ARCHIVE.add(d)
FONT_CSS = font_css()


def obstacles(page, keep_rects):
    """Rects of everything on the page that new text must not run into."""
    obs = []
    for b in page.get_text("dict", flags=pymupdf.TEXTFLAGS_TEXT)["blocks"]:
        if b["type"] == 0:
            for l in b["lines"]:
                r = pymupdf.Rect(l["bbox"])
                if not any(r.intersects(k) and (r & k).get_area() > 0.5 * r.get_area() for k in keep_rects):
                    obs.append(r)
    for img in page.get_image_info():
        obs.append(pymupdf.Rect(img["bbox"]))
    return obs


def boxes(page):
    """Drawn rectangles/shapes (table cells, game-board squares)."""
    out = []
    page_area = page.rect.get_area()
    for d in page.get_drawings():
        r = pymupdf.Rect(d["rect"])
        if r.width > 8 and r.height > 8 and r.get_area() < 0.5 * page_area:
            out.append(r)
    return out


def target_rect(page, seg, all_seg_rects, obs, drawn=()):
    lines = [pymupdf.Rect(r) for r in seg["lines"]]
    rect = pymupdf.Rect(lines[0])
    for r in lines[1:]:
        rect |= r
    pw, ph = page.rect.width, page.rect.height
    text_left = min([r.x0 for r in all_seg_rects] + [rect.x0])
    right_margin = max(pw - text_left, max(r.x1 for r in all_seg_rects))

    others = [o for o in obs if not (o & rect).get_area() > 0.5 * max(o.get_area(), 1)]
    # A drawn box that holds the text (a table cell) is a hard limit; other
    # boxes are obstacles like any other.
    cell = None
    for b in drawn:
        if b.contains(rect + (1, 1, -1, -1)):
            if cell is None or b.get_area() < cell.get_area():
                cell = b
        elif not b.intersects(rect):
            others.append(b)
    # Widen to the right until something sits beside us (or the margin).
    limit = right_margin
    for o in others:
        if o.y1 > rect.y0 + 1 and o.y0 < rect.y1 - 1 and o.x0 >= rect.x1 - 2:
            limit = min(limit, o.x0 - 4)
    if seg["align"] == "center":
        half = min(rect.x0 - text_left + (rect.width / 2), limit - (rect.x0 + rect.width / 2))
        half = max(half, rect.width / 2)
        cx = (rect.x0 + rect.x1) / 2
        new = pymupdf.Rect(cx - half, rect.y0, cx + half, rect.y1)
    else:
        new = pymupdf.Rect(rect.x0, rect.y0, max(rect.x1, limit), rect.y1)
    # Extend downward until the next thing below us.
    below = ph - 18
    for o in others:
        if o.y0 >= rect.y1 - 1 and o.x1 > new.x0 + 1 and o.x0 < new.x1 - 1:
            below = min(below, o.y0 - 1)
    new.y1 = max(rect.y1, below)
    # Now that the box is taller, make sure nothing beside the extra height
    # is in the way either.
    if seg["align"] != "center":
        for o in others:
            if o.y1 > rect.y0 + 1 and o.y0 < new.y1 - 1 and o.x0 >= rect.x1 - 2 and o.x0 < new.x1:
                new.x1 = max(rect.x1, o.x0 - 4)
    new.y0 -= 1
    if cell is not None:
        new &= cell + (2, 1, -2, -1)
        new |= rect
    return new, rect


def css_color(c):
    return f"#{c:06x}"


def build(json_path):
    data = json.loads(Path(json_path).read_text())
    src = SRC / data["source"]
    dest = DEST / data["source"]
    doc = pymupdf.open(src)
    segs_by_page = {}
    for s in data["segments"]:
        if s.get("es") and s["es"].strip() != s["en"].strip():
            segs_by_page.setdefault(s["page"], []).append(s)
    report = []
    if not segs_by_page:
        # Nothing to translate (e.g. a number chart): the English PDF is used.
        if dest.exists():
            dest.unlink()
        return None, report
    for pno, segs in segs_by_page.items():
        page = doc[pno - 1]
        page.clean_contents()
        all_rects = []
        for s in data["segments"]:
            if s["page"] == pno:
                all_rects += [pymupdf.Rect(r) for r in s["lines"]]
        keep = [pymupdf.Rect(r) for s in segs for r in s["lines"]]
        obs = obstacles(page, keep)
        drawn = boxes(page)
        plans = []
        for s in segs:
            # Other segments on the page are boundaries too, even though their
            # English text is being removed.
            mine = [pymupdf.Rect(r) for r in s["lines"]]
            # A segment translated as " " has been merged into the one before it,
            # so its space is free.
            neighbours = [pymupdf.Rect(r) for o in data["segments"]
                          if o["page"] == pno and o is not s and not (o.get("es") and not o["es"].strip())
                          for r in o["lines"]]
            neighbours = [n for n in neighbours if not any((n & m).get_area() > 0.5 * n.get_area() for m in mine)]
            target, orig = target_rect(page, s, all_rects, obs + neighbours, drawn)
            plans.append((s, target, orig))
        # Pass 1: remove the underlines that belonged to the English text.
        uls = [pymupdf.Rect(u) for s in segs for u in s.get("underlines", [])]
        if uls:
            for u in uls:
                page.add_redact_annot(u + (-1, -1, 1, 1), fill=False)
            page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE,
                                  graphics=pymupdf.PDF_REDACT_LINE_ART_REMOVE_IF_COVERED,
                                  text=pymupdf.PDF_REDACT_TEXT_NONE)
        # Pass 2: remove the English text. Boxes are trimmed vertically so
        # neighbouring glyphs (bullets, numbers) are not caught.
        for s in segs:
            for r in s["lines"]:
                rr = pymupdf.Rect(r)
                inset = rr.height * 0.25
                rr.y0 += inset
                rr.y1 -= inset
                page.add_redact_annot(rr, fill=False)
        page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE,
                              graphics=pymupdf.PDF_REDACT_LINE_ART_NONE,
                              text=pymupdf.PDF_REDACT_TEXT_REMOVE)
        for s, target, orig in plans:
            fam = family_for(s["font"])
            nlines = len(s["lines"])
            if nlines > 1:
                pitch = (s["lines"][-1][1] - s["lines"][0][1]) / (nlines - 1)
                lh = max(1.0, min(1.8, pitch / s["size"]))
            else:
                lh = 1.15
            css = FONT_CSS + (
                f"* {{font-family: '{fam}'; font-size: {s['size']}px; color: {css_color(s['color'])};"
                f" line-height: {lh:.2f}; margin: 0; padding: 0; text-align: {s['align']};}}")
            if not s["es"].strip():
                continue
            html = f"<div>{s['es']}</div>"
            spare, scale = page.insert_htmlbox(target, html, css=css, archive=ARCHIVE, scale_low=0.5)
            if spare < 0 or scale < 0.8:
                report.append(f"  p{pno} {s['id']}: scale {scale:.2f} spare {spare:.0f}")
    dest.parent.mkdir(parents=True, exist_ok=True)
    doc.subset_fonts()  # embed each font once, with only the glyphs used
    doc.save(dest, garbage=4, deflate=True, use_objstms=True)
    return dest, report


MANIFEST = ROOT / "src" / "i18n" / "spanishPdfs.json"


def write_manifest():
    """List every Spanish PDF so the website links to it instead of the English one."""
    names = sorted(str(p.relative_to(DEST)) for p in DEST.rglob("*.pdf"))
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(json.dumps(names, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    files = sys.argv[1:] or sorted(str(p) for p in (HERE / "translations").rglob("*.json"))
    for f in files:
        dest, report = build(f)
        if dest is None:
            print(f"(no Spanish changes, skipped) {Path(f).stem}")
            continue
        print(dest.relative_to(ROOT))
        for line in report:
            print(line)
    write_manifest()
