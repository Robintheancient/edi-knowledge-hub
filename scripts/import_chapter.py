"""Import a reviewed book-draft HTML file into the site.

Usage (run locally, not in CI):
    python3 -I scripts/import_chapter.py SOURCE.html SLUG

Writes src/content/SLUG.html (body only) and src/styles/chapters/SLUG.css (scoped
under .chapter-doc). Strips everything that must never reach the public site:
editorial notes, [VERIFY]/[CASE FILE] tags, draft-notes sections, scripts,
the editorial toggle and print running heads.
Requires beautifulsoup4: pip install -r scripts/requirements.txt
"""
import re
import sys
from pathlib import Path

from bs4 import BeautifulSoup

REMOVE_SELECTORS = [
    "script", "button.edtoggle", "a.skip", "div.rh", ".draft", ".tagw",
    ".verify", ".cf", ".ed", ".cpy", ".revbtn",
]


def scope_css(css: str) -> str:
    # Drop rules that must not leak or cannot be nested.
    css = re.sub(r"@page\s*\{[^}]*\}", "", css)
    css = re.sub(r"(?m)^\s*html\s*\{[^}]*\}", "", css)
    css = re.sub(r"(?m)^\s*body\s*\{[^}]*\}", "", css)
    css = re.sub(r"body\.reader[^{]*\{[^}]*\}", "", css)
    # :root variables move onto the wrapper itself.
    css = re.sub(r":root\s*\{", "&{", css)
    css = re.sub(r"(?<![\w-])html\s*\{[^}]*\}", "", css)
    return ".chapter-doc{font-family:\"Iowan Old Style\",\"Palatino Linotype\",Palatino,Georgia,serif;\n" + css + "\n}\n"


def main(src: str, slug: str) -> None:
    root = Path(__file__).resolve().parent.parent
    soup = BeautifulSoup(Path(src).read_text(encoding="utf-8"), "html.parser")
    style = "\n".join(s.get_text() for s in soup.find_all("style"))
    body = soup.body
    for sel in REMOVE_SELECTORS:
        for el in body.select(sel):
            el.decompose()
    # Keep the SVG <defs> sprite (markers/patterns) and the <main> content.
    parts = []
    for svg in body.find_all("svg", recursive=False):
        parts.append(str(svg))
    main_el = body.find("main")
    main_el.name = "div"
    main_el["class"] = ["book"]
    if main_el.has_attr("id"):
        del main_el["id"]
    parts.append(str(main_el))
    html = "\n".join(parts)
    leftovers = [w for w in ("[VERIFY", "[CASE FILE", "Draft notes", "remove before publication") if w in html]
    if leftovers:
        sys.exit(f"Refusing to import: editorial text still present: {leftovers}")
    (root / "src/content").mkdir(parents=True, exist_ok=True)
    (root / "src/styles/chapters").mkdir(parents=True, exist_ok=True)
    (root / f"src/content/{slug}.html").write_text(html, encoding="utf-8")
    (root / f"src/styles/chapters/{slug}.css").write_text(scope_css(style), encoding="utf-8")
    print(f"Imported {src} -> src/content/{slug}.html ({len(html):,} chars)")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
