#!/usr/bin/env python3
"""Prueba rápida de dist/index.html con Chromium (Playwright).

Recorre los 13 pasos, prueba la importación de Excel y arma el PPTX.
Uso: python3 build.py && python3 tests/smoke_test.py
"""
import asyncio, sys, tempfile
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist" / "index.html"
STEPS = ["base", "prev", "research", "obj", "prod", "lanz", "cont", "crea", "pauta", "cpauta", "proto", "extra", "pend", "gen", "plan", "cal", "ads", "com"]


def make_xlsx(path):
    import openpyxl
    wb = openpyxl.Workbook(); ws = wb.active
    ws.append(["Lista de precios"]); ws.append([])
    ws.append(["SKU", "Descripción", "Precio lista", "Promo"])
    ws.append(["A1", "Calza térmica", "$ 32.900", "15% off"])
    ws.append(["A2", "Buzo oversize", 45900, ""])
    wb.save(path)


async def main():
    tmp = Path(tempfile.mkdtemp())
    # Fuera de Claude no hay capacidad de descargas: se intercepta el blob.
    html = DIST.read_text(encoding="utf-8").replace(
        'if(!dl){toast("La descarga no está disponible en esta vista.");return}',
        'if(!dl){window.__b=blob;return}')
    page_file = tmp / "index.html"; page_file.write_text(html, encoding="utf-8")
    xlsx = tmp / "productos.xlsx"; make_xlsx(xlsx)

    errors = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1300, "height": 900})
        pg.on("pageerror", lambda e: errors.append(str(e)))
        await pg.goto(page_file.as_uri()); await pg.wait_for_timeout(2500)

        for s in STEPS:
            await pg.evaluate(f"location.hash='{s}'"); await pg.wait_for_timeout(150)
            visible = await pg.evaluate(f"!document.getElementById('{s}').hidden")
            assert visible, f"El paso {s} no se muestra"

        await pg.evaluate("location.hash='prod'"); await pg.wait_for_timeout(150)
        before = await pg.evaluate("document.querySelectorAll('#prod table.rows tbody tr').length")
        await pg.set_input_files("#xlFile", str(xlsx)); await pg.wait_for_timeout(800)
        await pg.click("#xlImp"); await pg.wait_for_timeout(300)
        after = await pg.evaluate("document.querySelectorAll('#prod table.rows tbody tr').length")
        assert after == before + 2, f"Excel: esperaba {before + 2} filas, hay {after}"

        await pg.evaluate("location.hash='gen'"); await pg.wait_for_timeout(150)
        await pg.click("#bPPT"); await pg.wait_for_timeout(4000)
        size = await pg.evaluate("window.__b ? window.__b.size : 0")
        assert size > 50_000, "El PPTX no se generó"
        await b.close()

    if errors:
        print("Errores de JavaScript:", *errors, sep="\n  "); sys.exit(1)
    print(f"OK · 14 pasos + calendario, Excel importado, PPTX de {size // 1024} KB")


asyncio.run(main())
