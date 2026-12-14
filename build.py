#!/usr/bin/env python3
"""Arma dist/index.html: un solo archivo con CSS, JS y logos adentro.

Uso:  python3 build.py
El artifact de Claude necesita un único HTML autocontenido, por eso se edita en src/
y se publica lo que sale en dist/.
"""
import base64
from pathlib import Path

ROOT = Path(__file__).parent
src, assets = ROOT / "src", ROOT / "assets"

html = (src / "template.html").read_text(encoding="utf-8")
css = (src / "styles.css").read_text(encoding="utf-8")
js = (src / "app.js").read_text(encoding="utf-8")
svg = (assets / "emisarios-logotipo-currentcolor.svg").read_text(encoding="utf-8")
b64 = lambda p: base64.b64encode((assets / p).read_bytes()).decode()

js = js.replace("__LOGO_BLANCO__", b64("emisarios-logotipo-blanco.png"))
js = js.replace("__LOGO_NEGRO__", b64("emisarios-logotipo-negro.png"))
html = html.replace("/*STYLES*/", css).replace("/*APP*/", js).replace("<!--LOGO_SVG-->", svg)

for marker in ("/*STYLES*/", "/*APP*/", "<!--LOGO_SVG-->", "__LOGO_BLANCO__", "__LOGO_NEGRO__"):
    assert marker not in html, f"Quedó sin reemplazar: {marker}"

out = ROOT / "dist" / "index.html"
out.parent.mkdir(exist_ok=True)
out.write_text(html, encoding="utf-8")
print(f"OK → {out.relative_to(ROOT)} ({out.stat().st_size // 1024} KB)")
