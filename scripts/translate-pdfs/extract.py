"""Extract translatable text segments from the worksheet PDFs.

Usage: python extract.py <pdf> [<pdf> ...]

For each PDF, writes translations/<subject>/<name>.json next to this script
(creating it if needed). Each segment has an id, its English text as light
HTML (<b>, <i>, <u>), and an "es" field to fill in with the Spanish. Existing
"es" values are kept when a file is re-extracted, so re-running is safe.
"""
import json
import re
import sys
from pathlib import Path

import pymupdf

HERE = Path(__file__).resolve().parent
OUT = HERE / "translations"

BULLETS = {"•", "", "▪", "◦", "○", "●", "■", "□", "", "-", "–", "o", "§", "Ø", "✓", "➢", "❖"}
NUMBERED = re.compile(r"^\s*(\(?\d{1,2}[.)]|[a-zA-Z][.)])\s")
HAS_LETTERS = re.compile(r"[A-Za-z]{2,}")


def underline_rects(page):
    out = []
    for d in page.get_drawings():
        for item in d["items"]:
            if item[0] == "re":
                r = item[1]
            elif item[0] == "l":
                r = pymupdf.Rect(item[1], item[2])
            else:
                continue
            if r.height <= 2.5 and r.width >= 4:
                out.append(pymupdf.Rect(r))
    return out


def underline_for(span_rect, ul_rects):
    for r in ul_rects:
        if span_rect.y1 - 5 <= r.y0 <= span_rect.y1 + 4:
            overlap = min(r.x1, span_rect.x1) - max(r.x0, span_rect.x0)
            if overlap >= 0.6 * span_rect.width:
                return r
    return None


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def span_html(spans, base_size=None):
    """Join spans into HTML, merging runs with the same style."""
    parts = []
    cur_style, cur_text = None, ""
    for s in spans:
        big = 0
        if base_size and s["size"] - base_size >= 1.5:
            big = round(s["size"])
        style = (s["bold"], s["italic"], s["underline"], big) if s["text"].strip() else cur_style
        if style is None:
            style = (False, False, False, 0)
        if style != cur_style and cur_text:
            parts.append((cur_style, cur_text))
            cur_text = ""
        cur_style = style
        cur_text += s["text"]
    if cur_text:
        parts.append((cur_style, cur_text))
    html = ""
    for (b, i, u, big), text in parts:
        t = esc(text)
        lead = len(t) - len(t.lstrip())
        trail = len(t) - len(t.rstrip())
        core = t.strip()
        if not core:
            html += t
            continue
        if u:
            core = f"<u>{core}</u>"
        if i:
            core = f"<i>{core}</i>"
        if b:
            core = f"<b>{core}</b>"
        if big:
            core = f'<span style="font-size:{big}px">{core}</span>'
        html += t[:lead] + core + (t[len(t) - trail:] if trail else "")
    return re.sub(r"\s+", " ", html).strip()


def page_lines(page):
    ul = underline_rects(page)
    lines = []
    d = page.get_text("dict", flags=pymupdf.TEXTFLAGS_TEXT)
    for bi, b in enumerate(d["blocks"]):
        if b["type"] != 0:
            continue
        for l in b["lines"]:
            if abs(l["dir"][1]) > 0.01:
                continue  # rotated text: leave alone
            spans = []
            for s in l["spans"]:
                if not s["text"]:
                    continue
                r = pymupdf.Rect(s["bbox"])
                spans.append({
                    "text": s["text"],
                    "bbox": list(r),
                    "font": s["font"],
                    "size": s["size"],
                    "color": s["color"],
                    "bold": bool(s["flags"] & 16) or "Bold" in s["font"] or "Black" in s["font"],
                    "italic": bool(s["flags"] & 2) or "Italic" in s["font"] or "Oblique" in s["font"],
                    "ul_rect": underline_for(r, ul) if s["text"].strip() else None,
                })
            for sp in spans:
                sp["underline"] = sp["ul_rect"] is not None
                sp["ul_rect"] = list(sp["ul_rect"]) if sp["ul_rect"] else None
            if not spans or not "".join(s["text"] for s in spans).strip():
                continue
            # Split off a leading bullet glyph so it is left untouched.
            bullet = None
            first = spans[0]
            if first["text"].strip() in BULLETS and len(spans) > 1:
                bullet = spans.pop(0)
            while spans and not spans[0]["text"].strip():
                spans.pop(0)
            if not spans:
                continue
            text = "".join(s["text"] for s in spans)
            rect = pymupdf.Rect(spans[0]["bbox"])
            for s in spans[1:]:
                rect |= pymupdf.Rect(s["bbox"])
            lines.append({"block": bi, "spans": spans, "text": text, "rect": rect, "bullet": bullet})
    return lines


def line_size(ln):
    return dominant(ln["spans"], "size")


def all_bold(ln):
    return all(s["bold"] for s in ln["spans"] if s["text"].strip())


def group_segments(lines):
    """Group physical lines into paragraphs (segments)."""
    segs = []
    for ln in lines:
        prev = segs[-1][-1] if segs else None
        start_new = True
        if prev is not None and prev["block"] == ln["block"]:
            size = line_size(ln)
            gap = ln["rect"].y0 - prev["rect"].y1
            same_col = abs(ln["rect"].x0 - prev["rect"].x0) < 25 or (
                prev["rect"].x0 - 2 <= ln["rect"].x0 <= prev["rect"].x1)
            below = -2 <= gap <= 0.9 * size
            starts_item = ln["bullet"] is not None or NUMBERED.match(ln["text"])
            prev_size = line_size(prev)
            heading_break = all_bold(prev) != all_bold(ln)
            if same_col and below and not starts_item and not heading_break and abs(size - prev_size) < 1.5:
                start_new = False
        if start_new:
            segs.append([ln])
        else:
            segs[-1].append(ln)
    return segs


def dominant(spans, key):
    weights = {}
    for s in spans:
        weights[s[key]] = weights.get(s[key], 0) + len(s["text"].strip())
    return max(weights, key=weights.get)


def extract(pdf_path):
    pdf_path = Path(pdf_path)
    subject = pdf_path.parent.name
    doc = pymupdf.open(pdf_path)
    segments = []
    for pno, page in enumerate(doc):
        lines = page_lines(page)
        if not lines:
            continue
        for seg in group_segments(lines):
            text = " ".join(l["text"].strip() for l in seg)
            if not HAS_LETTERS.search(text):
                continue
            spans = [s for l in seg for s in l["spans"]]
            base = dominant(spans, "size")
            html_lines = [span_html(l["spans"], base) for l in seg]
            html = ""
            for h in html_lines:
                if html.endswith("-") and not html.endswith(" -"):
                    html = html[:-1] + h
                else:
                    html = (html + " " + h).strip()
            # Alignment: centred if line centres agree but left edges differ,
            # or a single short line sits near the page centre.
            centers = [(l["rect"].x0 + l["rect"].x1) / 2 for l in seg]
            lefts = [l["rect"].x0 for l in seg]
            pw = page.rect.width
            if len(seg) > 1:
                centered = max(centers) - min(centers) < 6 and max(lefts) - min(lefts) > 6
            else:
                left_margin = min(l["rect"].x0 for l in lines)
                centered = (abs(centers[0] - pw / 2) < 12 and seg[0]["rect"].width < pw * 0.7
                            and seg[0]["bullet"] is None and seg[0]["rect"].x0 > left_margin + 30)
            segments.append({
                "id": f"p{pno + 1}-{len([s for s in segments if s['page'] == pno + 1]) + 1}",
                "page": pno + 1,
                "lines": [list(l["rect"]) for l in seg],
                "bullets": [l["bullet"] is not None for l in seg],
                "underlines": sorted({tuple(round(v, 2) for v in sp["ul_rect"]) for sp in spans if sp["ul_rect"]}),
                "font": dominant(spans, "font"),
                "size": round(dominant(spans, "size"), 2),
                "color": dominant(spans, "color"),
                "align": "center" if centered else "left",
                "en": html,
            })
    out_file = OUT / subject / (pdf_path.stem + ".json")
    old = {}
    if out_file.exists():
        for s in json.loads(out_file.read_text())["segments"]:
            if s.get("es") is not None:
                old[(s["page"], s["en"])] = s["es"]
    for s in segments:
        s["es"] = old.get((s["page"], s["en"]))
    out_file.parent.mkdir(parents=True, exist_ok=True)
    out_file.write_text(json.dumps({"source": f"{subject}/{pdf_path.name}", "segments": segments},
                                   ensure_ascii=False, indent=1))
    return out_file, segments


if __name__ == "__main__":
    for p in sys.argv[1:]:
        f, segs = extract(p)
        print(f"{len(segs):4d} segments  {f.relative_to(HERE)}")
