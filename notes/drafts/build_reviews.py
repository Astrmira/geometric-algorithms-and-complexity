"""Build the internal reading editions. Requires pdfLaTeX, reportlab and pypdf."""

from io import BytesIO
from pathlib import Path
from subprocess import run

from pypdf import PdfReader, PdfWriter
from reportlab.lib.colors import HexColor
from reportlab.pdfgen.canvas import Canvas


HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
WORK = ROOT / "tmp" / "pdfs"
OUT = ROOT / "output" / "pdf"
PAPERS = (
    ("rectangle-piercing", "Explicit bounds for piercing rectangles", 7),
    ("congruent-balls", "Strong nets for translates in three dimensions", 13),
    ("strong-nets", "Strong nets for balls and halfspaces", 34),
    ("euclidean-navigation", "Integrality gaps for Euclidean navigation", 38),
)


def running_matter(width, height, page, total, title):
    """Draw the running heads, separators and folios as vector content."""
    stream = BytesIO()
    pdf = Canvas(stream, pagesize=(width, height), invariant=True)
    left = 25 * 72 / 25.4
    right = width-left
    teal = HexColor("#006C68")
    slate = HexColor("#496273")
    line = HexColor("#ABC7C7")
    pdf.setLineWidth(0.5)
    pdf.setStrokeColor(line)
    if page > 1:
        pdf.setFillColor(slate)
        pdf.setFont("Helvetica", 9)
        pdf.drawString(left, height-39, title)
        pdf.setFont("Helvetica-Bold", 8)
        pdf.drawRightString(right, height-39, "INTERNAL DRAFT")
        pdf.line(left, height-48, right, height-48)
    pdf.line(left, 49, right, 49)
    pdf.setFillColor(teal)
    pdf.rect(left, 32, 11, 6, stroke=0, fill=1)
    pdf.setFillColor(slate)
    pdf.setFont("Helvetica", 8.5)
    pdf.drawString(left+18, 32, "Geometric algorithms and complexity")
    pdf.drawRightString(right-44, 32, "December 2026")
    pdf.setFillColor(teal)
    pdf.setFont("Helvetica-Bold", 9)
    pdf.drawRightString(right, 32, f"{page} / {total}")
    pdf.showPage()
    pdf.save()
    stream.seek(0)
    return PdfReader(stream).pages[0]


def build(slug, title, expected_pages):
    engine = ["pdflatex", "-interaction=nonstopmode", "-halt-on-error",
              f"-output-directory={WORK}", f"-jobname={slug}",
              rf"\def\ReviewOverlay{{1}}\input{{{slug}.tex}}"]
    for _ in range(2):
        run(engine, cwd=HERE, check=True)
    writer = PdfWriter(clone_from=WORK / f"{slug}.pdf")
    total = len(writer.pages)
    if total != expected_pages:
        print(f"{slug} has {total} pages. Check the page references.")
    for i, page in enumerate(writer.pages, 1):
        w, h = float(page.mediabox.width), float(page.mediabox.height)
        page.merge_page(running_matter(w, h, i, total, title))
    writer.add_metadata({"/Title": title, "/Author": "", "/Producer": "pdfLaTeX and ReportLab"})
    writer.write(OUT / f"{slug}.pdf")
    writer.close()


if __name__ == "__main__":
    WORK.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)
    for paper in PAPERS:
        build(*paper)
