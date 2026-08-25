from pathlib import Path

from PIL import Image
from reportlab.lib.colors import Color, HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "public" / "models" / "forza"
OPTIONS = ASSETS / "floating-options"
ORBIT = ASSETS / "orbit-keyframes-floating-55"
REFERENCES = ROOT / "docs" / "references" / "porsche-stage"
OUTPUT = ROOT / "output" / "pdf" / "okno-forza-floating-direction-review.pdf"
TMP_ASSETS = ROOT / "tmp" / "pdfs" / "forza-client-pack-assets"

PAGE_W = 960
PAGE_H = 540
MARGIN = 38

INK = HexColor("#050706")
PANEL = HexColor("#09100D")
PANEL_2 = HexColor("#101612")
BONE = HexColor("#F1EEE6")
MUTED = HexColor("#A8ADA7")
GOLD = HexColor("#BDA16B")
GREEN = HexColor("#173329")
HAIRLINE = HexColor("#34433C")

REGULAR = "/usr/share/fonts/open-sans/OpenSans-Regular.ttf"
BOLD = "/usr/share/fonts/open-sans/OpenSans-Semibold.ttf"
pdfmetrics.registerFont(TTFont("OKNO Sans", REGULAR))
pdfmetrics.registerFont(TTFont("OKNO Sans Bold", BOLD))


def image_size(path: Path) -> tuple[int, int]:
    with Image.open(path) as image:
        return image.size


def prepared_image(path: Path) -> Path:
    TMP_ASSETS.mkdir(parents=True, exist_ok=True)
    prepared = TMP_ASSETS / f"{path.parent.name}-{path.stem}.jpg"
    if prepared.exists() and prepared.stat().st_mtime >= path.stat().st_mtime:
        return prepared
    with Image.open(path) as source:
        image = source.convert("RGB")
        image.thumbnail((1800, 1013), Image.Resampling.LANCZOS)
        image.save(prepared, "JPEG", quality=88, optimize=True, progressive=True)
    return prepared


def draw_fit(c: canvas.Canvas, path: Path, x: float, y: float, w: float, h: float) -> None:
    path = prepared_image(path)
    iw, ih = image_size(path)
    scale = min(w / iw, h / ih)
    dw = iw * scale
    dh = ih * scale
    c.drawImage(str(path), x + (w - dw) / 2, y + (h - dh) / 2, dw, dh, mask="auto")


def draw_cover_crop(
    c: canvas.Canvas,
    path: Path,
    x: float,
    y: float,
    w: float,
    h: float,
    opacity: float = 1.0,
) -> None:
    path = prepared_image(path)
    iw, ih = image_size(path)
    scale = max(w / iw, h / ih)
    dw = iw * scale
    dh = ih * scale
    c.saveState()
    c.rect(x, y, w, h, stroke=0, fill=0)
    c.clipPath(c.beginPath(), stroke=0, fill=0)
    if opacity < 1:
        c.setFillAlpha(opacity)
    c.drawImage(str(path), x + (w - dw) / 2, y + (h - dh) / 2, dw, dh, mask="auto")
    c.restoreState()


def header(c: canvas.Canvas, section: str, page: int) -> None:
    c.setFillColor(BONE)
    c.setFont("OKNO Sans", 13)
    c.drawString(MARGIN, PAGE_H - 31, "O K N O")
    c.setFillColor(MUTED)
    c.setFont("OKNO Sans", 6.5)
    c.drawString(MARGIN, PAGE_H - 43, "M O D H O M E S")
    c.setFillColor(GOLD)
    c.setFont("OKNO Sans", 7)
    c.drawRightString(PAGE_W - MARGIN - 26, PAGE_H - 35, section.upper())
    c.setFillColor(MUTED)
    c.drawRightString(PAGE_W - MARGIN, PAGE_H - 35, f"{page:02d}")
    c.setStrokeColor(HAIRLINE)
    c.setLineWidth(0.5)
    c.line(MARGIN, PAGE_H - 55, PAGE_W - MARGIN, PAGE_H - 55)


def footer(c: canvas.Canvas, note: str = "FOR CLIENT DIRECTION REVIEW") -> None:
    c.setStrokeColor(HAIRLINE)
    c.setLineWidth(0.5)
    c.line(MARGIN, 24, PAGE_W - MARGIN, 24)
    c.setFillColor(MUTED)
    c.setFont("OKNO Sans", 6)
    c.drawString(MARGIN, 12, note)
    c.drawRightString(PAGE_W - MARGIN, 12, "18 AUG 2026")


def title(c: canvas.Canvas, overline: str, heading: str, subline: str = "") -> None:
    c.setFillColor(GOLD)
    c.setFont("OKNO Sans", 7.5)
    c.drawString(MARGIN, PAGE_H - 83, overline.upper())
    c.setFillColor(BONE)
    c.setFont("OKNO Sans", 25)
    c.drawString(MARGIN, PAGE_H - 116, heading)
    if subline:
        c.setFillColor(MUTED)
        c.setFont("OKNO Sans", 8.5)
        c.drawString(MARGIN, PAGE_H - 135, subline)


def status_pill(c: canvas.Canvas, x: float, y: float, text: str, selected: bool = False) -> None:
    c.setFillColor(GOLD if selected else PANEL_2)
    c.roundRect(x, y, 105, 18, 9, stroke=0, fill=1)
    c.setFillColor(INK if selected else BONE)
    c.setFont("OKNO Sans Bold", 6.6)
    c.drawCentredString(x + 52.5, y + 6.3, text.upper())


def card(
    c: canvas.Canvas,
    path: Path,
    x: float,
    y: float,
    w: float,
    h: float,
    label: str,
    caption: str,
    status: str = "",
    selected: bool = False,
) -> None:
    c.setFillColor(PANEL)
    c.roundRect(x, y, w, h, 10, stroke=0, fill=1)
    image_y = y + 60
    image_h = h - 72
    draw_fit(c, path, x + 8, image_y, w - 16, image_h)
    c.setFillColor(BONE)
    c.setFont("OKNO Sans Bold", 9)
    c.drawString(x + 12, y + 38, label)
    c.setFillColor(MUTED)
    c.setFont("OKNO Sans", 6.5)
    c.drawString(x + 12, y + 22, caption)
    if status:
        pill_w = 86
        c.setFillColor(GOLD if selected else PANEL_2)
        c.roundRect(x + w - pill_w - 12, y + 28, pill_w, 16, 8, stroke=0, fill=1)
        c.setFillColor(INK if selected else BONE)
        c.setFont("OKNO Sans Bold", 5.8)
        c.drawCentredString(x + w - pill_w / 2 - 12, y + 33.5, status.upper())


def paragraph(c: canvas.Canvas, x: float, y: float, lines: list[str], size: float = 8.5) -> None:
    c.setFillColor(MUTED)
    c.setFont("OKNO Sans", size)
    leading = size * 1.6
    for index, line in enumerate(lines):
        c.drawString(x, y - index * leading, line)


def draw_cover(c: canvas.Canvas) -> None:
    c.setFillColor(INK)
    c.rect(0, 0, PAGE_W, PAGE_H, stroke=0, fill=1)
    draw_fit(c, OPTIONS / "forza-client-levitation-no-base-v1.png", 265, 35, 695, 500)
    c.saveState()
    c.setFillColor(Color(0.02, 0.03, 0.025, alpha=0.83))
    c.rect(0, 0, 405, PAGE_H, stroke=0, fill=1)
    c.restoreState()
    c.setFillColor(BONE)
    c.setFont("OKNO Sans", 15)
    c.drawString(46, 482, "O K N O")
    c.setFillColor(GOLD)
    c.setFont("OKNO Sans", 7)
    c.drawString(46, 372, "FORZA - SIGNATURE COLLECTION")
    c.setFillColor(BONE)
    c.setFont("OKNO Sans", 34)
    c.drawString(46, 324, "Floating product")
    c.drawString(46, 282, "stage directions")
    c.setFillColor(MUTED)
    c.setFont("OKNO Sans", 9)
    c.drawString(46, 242, "Concept options, refinements, and the current")
    c.drawString(46, 226, "client-directed no-base levitation treatment.")
    status_pill(c, 46, 178, "DIRECTION REVIEW", True)
    c.setFillColor(MUTED)
    c.setFont("OKNO Sans", 6.5)
    c.drawString(46, 42, "PREPARED 18 AUG 2026")
    c.showPage()


def draw_porsche_reference(c: canvas.Canvas) -> None:
    c.setFillColor(INK)
    c.rect(0, 0, PAGE_W, PAGE_H, stroke=0, fill=1)
    header(c, "Porsche presentation reference", 2)
    title(
        c,
        "Reference / Motion and scale",
        "The product remains the event",
        "Reference screenshots showing the scale, controlled light, silhouette, and rotation language we want to translate for OKNO.",
    )
    gap = 14
    card_w = (PAGE_W - MARGIN * 2 - gap * 2) / 3
    card(
        c,
        REFERENCES / "product-three-quarter.jpg",
        MARGIN,
        55,
        card_w,
        330,
        "1. Confrontational scale",
        "Product dominates the viewport.",
    )
    card(
        c,
        REFERENCES / "rear-silhouette.jpg",
        MARGIN + card_w + gap,
        55,
        card_w,
        330,
        "2. Rotation as narrative",
        "Each angle reveals a new read.",
    )
    card(
        c,
        REFERENCES / "side-silhouette.jpg",
        MARGIN + (card_w + gap) * 2,
        55,
        card_w,
        330,
        "3. Light before detail",
        "Silhouette and color shape the reveal.",
    )
    footer(c, "THIRD-PARTY REFERENCE SCREENSHOTS - PRESENTATION AND MOTION DIRECTION ONLY")
    c.showPage()


def draw_early_directions(c: canvas.Canvas) -> None:
    c.setFillColor(INK)
    c.rect(0, 0, PAGE_W, PAGE_H, stroke=0, fill=1)
    header(c, "Three generated directions", 3)
    title(c, "01 / OKNO options", "Three ways to stage the Forza", "Each option keeps the subtle emerald glow and near-black luxury atmosphere.")
    gap = 14
    card_w = (PAGE_W - MARGIN * 2 - gap * 2) / 3
    card(
        c,
        OPTIONS / "forza-floating-01-invisible.png",
        MARGIN,
        55,
        card_w,
        330,
        "Option 1. Blank levitation",
        "No visible mechanism; shadow only.",
        "Option 01",
    )
    card(
        c,
        OPTIONS / "forza-floating-02-gold-ring.png",
        MARGIN + card_w + gap,
        55,
        card_w,
        330,
        "Option 2. Gold orbit ring",
        "Graphic luxury support cue.",
        "Option 02",
    )
    card(
        c,
        OPTIONS / "forza-floating-03-water-mist.png",
        MARGIN + (card_w + gap) * 2,
        55,
        card_w,
        330,
        "Option 3. Reflective mist",
        "Water reflection and soft atmosphere.",
        "Option 03",
    )
    footer(c)
    c.showPage()


def draw_two_up(
    c: canvas.Canvas,
    page: int,
    section: str,
    overline: str,
    heading: str,
    subline: str,
    left_path: Path,
    left_label: str,
    left_caption: str,
    right_path: Path,
    right_label: str,
    right_caption: str,
    left_status: str = "",
    right_status: str = "",
    left_selected: bool = False,
    right_selected: bool = False,
) -> None:
    c.setFillColor(INK)
    c.rect(0, 0, PAGE_W, PAGE_H, stroke=0, fill=1)
    header(c, section, page)
    title(c, overline, heading, subline)
    gap = 16
    card_w = (PAGE_W - MARGIN * 2 - gap) / 2
    card(
        c,
        left_path,
        MARGIN,
        55,
        card_w,
        330,
        left_label,
        left_caption,
        left_status,
        left_selected,
    )
    card(
        c,
        right_path,
        MARGIN + card_w + gap,
        55,
        card_w,
        330,
        right_label,
        right_caption,
        right_status,
        right_selected,
    )
    footer(c)
    c.showPage()


def draw_previous_selected(c: canvas.Canvas) -> None:
    c.setFillColor(INK)
    c.rect(0, 0, PAGE_W, PAGE_H, stroke=0, fill=1)
    header(c, "Previous selected direction", 6)
    title(c, "04 / Previous lock", "Green glow, clean 55 cm float", "The direction approved before the latest client request to remove the platform.")
    c.setFillColor(PANEL)
    c.roundRect(MARGIN, 55, 600, 330, 10, stroke=0, fill=1)
    draw_fit(c, OPTIONS / "forza-floating-green-clean-55cm.png", MARGIN + 8, 63, 584, 314)
    status_pill(c, 680, 348, "SUPERSEDED", False)
    c.setFillColor(BONE)
    c.setFont("OKNO Sans Bold", 12)
    c.drawString(680, 317, "What was locked")
    paragraph(
        c,
        680,
        288,
        [
            "55 cm apparent float",
            "Subtle emerald glow",
            "No mist below platform",
            "Restrained water reflection",
            "Warm rim light",
        ],
        8,
    )
    c.setFillColor(GOLD)
    c.setFont("OKNO Sans Bold", 7)
    c.drawString(680, 167, "WHY IT CHANGED")
    paragraph(c, 680, 145, ["Client requested the large", "rectangular base be removed", "so the cabin itself levitates."], 7.5)
    footer(c)
    c.showPage()


def draw_orbit(c: canvas.Canvas) -> None:
    c.setFillColor(INK)
    c.rect(0, 0, PAGE_W, PAGE_H, stroke=0, fill=1)
    header(c, "Previous orbit feasibility", 7)
    title(c, "05 / Motion study", "Eight conceptual viewing angles", "This sheet proved the scroll-rotation idea before the no-base art direction arrived.")
    c.setFillColor(PANEL)
    c.roundRect(MARGIN, 80, PAGE_W - MARGIN * 2, 285, 10, stroke=0, fill=1)
    draw_fit(c, ORBIT / "forza-float-contact-sheet.jpg", MARGIN + 10, 90, PAGE_W - MARGIN * 2 - 20, 265)
    c.setFillColor(MUTED)
    c.setFont("OKNO Sans", 7)
    c.drawString(MARGIN, 54, "Front 3/4 -> side -> rear -> opposite side -> front 3/4")
    c.drawRightString(PAGE_W - MARGIN, 54, "Rear and right elevations are generated interpretations, not construction data.")
    footer(c)
    c.showPage()


def draw_current_direction(c: canvas.Canvas) -> None:
    c.setFillColor(INK)
    c.rect(0, 0, PAGE_W, PAGE_H, stroke=0, fill=1)
    header(c, "Current client direction", 4)
    title(c, "02 / Latest client direction", "The cabin becomes the object", "Large, isolated, and visibly detached from an almost-black landscape.")
    c.setFillColor(PANEL)
    c.roundRect(MARGIN, 55, 650, 330, 10, stroke=0, fill=1)
    draw_fit(c, OPTIONS / "forza-client-levitation-no-base-v1.png", MARGIN + 8, 63, 634, 314)
    status_pill(c, 723, 348, "CURRENT REVIEW", True)
    c.setFillColor(BONE)
    c.setFont("OKNO Sans Bold", 11)
    c.drawString(723, 316, "Direction lock")
    paragraph(
        c,
        723,
        289,
        [
            "No large timber platform",
            "No gold orbit ring",
            "Cabin fills about 70% width",
            "150-250 px apparent air gap",
            "Detached diffused shadow",
            "Barely visible real landscape",
            "Near-black tropical atmosphere",
        ],
        7.3,
    )
    c.setFillColor(GOLD)
    c.setFont("OKNO Sans Bold", 6.7)
    c.drawString(723, 144, "MOTION AFTER APPROVAL")
    paragraph(c, 723, 123, ["2-3 degree autonomous rotation", "10-20 px slow vertical drift", "Scroll controls the main orbit"], 6.8)
    footer(c)
    c.showPage()


def draw_final_comparison(c: canvas.Canvas) -> None:
    c.setFillColor(INK)
    c.rect(0, 0, PAGE_W, PAGE_H, stroke=0, fill=1)
    header(c, "Decision summary", 9)
    title(c, "07 / Approval gate", "Confirm the no-base composition", "Once the still is approved, the new angle set and scroll-controlled motion can be produced.")
    gap = 16
    card_w = (PAGE_W - MARGIN * 2 - gap) / 2
    card(
        c,
        OPTIONS / "forza-floating-green-clean-55cm.png",
        MARGIN,
        82,
        card_w,
        300,
        "Previous: platform stage",
        "Selected earlier, now superseded.",
        "Previous",
    )
    card(
        c,
        OPTIONS / "forza-client-levitation-no-base-v1.png",
        MARGIN + card_w + gap,
        82,
        card_w,
        300,
        "Current: cabin levitation",
        "Recommended basis for the next angle set.",
        "Approve this",
        True,
    )
    c.setFillColor(BONE)
    c.setFont("OKNO Sans Bold", 8)
    c.drawString(MARGIN, 57, "Approval needed: cabin scale, air gap, shadow softness, and background visibility.")
    footer(c, "CLIENT APPROVAL GATE - NO VIDEO GENERATED FROM THIS DIRECTION YET")
    c.showPage()


def build() -> Path:
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    c = canvas.Canvas(str(OUTPUT), pagesize=(PAGE_W, PAGE_H), pageCompression=1)
    c.setTitle("OKNO Forza Floating Direction Review")
    c.setAuthor("OKNO Homes Project Team")
    c.setSubject("Forza floating product-stage image options")

    draw_cover(c)
    draw_porsche_reference(c)
    draw_early_directions(c)
    draw_current_direction(c)

    c.save()
    return OUTPUT


if __name__ == "__main__":
    print(build())
