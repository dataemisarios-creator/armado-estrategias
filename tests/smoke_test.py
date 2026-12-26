#!/usr/bin/env python3
"""Pruebas de dist/index.html con Chromium (Playwright).

1. Recorre los 6 pasos de la estrategia y las vistas de Contenido, Pauta y Resultados.
2. Importa un Excel de productos y arma las dos presentaciones (cliente y anexo interno).
3. Verifica la metodología para cada tipo de marca:
   - el mix del funnel del plan base queda a ±8 puntos de su meta;
   - al armar un mes, las piezas de feed coinciden con el volumen (las series no se pasan);
   - el calendario no pone piezas en días sin publicación ni en feriados (salvo fechas fijas).
4. El ID de la estrategia no cambia al renombrar el cliente y el ejemplo no pierde plata.
Uso: python3 build.py && python3 tests/smoke_test.py
"""
import asyncio, sys, tempfile, json
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist" / "index.html"
STEPS = ["base","prev","research","prod","lanz","crea","insp","obj","cont","pauta","cpauta","proto","cierre"]
MODS = ["mapa","planq","estr","plan","cal","prodq","ads","mes"]
HOOK = "window.__T=()=>({S,calGen,funMix,volMes,feriados,PLANES,setMes,armarMes,checks,go});"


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
    html = DIST.read_text(encoding="utf-8").replace(
        'if(!dl){toast("La descarga no está disponible en esta vista.");return}',
        'if(!dl){window.__b=(typeof blob!=="undefined"?blob:null);return}')
    i = html.index("const LOGO_N="); j = html.index("\n", i)
    html = html[:j] + "\n" + HOOK + html[j:]
    page_file = tmp / "index.html"; page_file.write_text(html, encoding="utf-8")
    xlsx = tmp / "productos.xlsx"; make_xlsx(xlsx)
    errors, fails = [], []
    def check(ok, msg):
        if not ok: fails.append(msg)

    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1300, "height": 900})
        pg.on("pageerror", lambda e: errors.append(str(e)))
        await pg.goto(page_file.as_uri()); await pg.wait_for_timeout(2000)

        for s in STEPS + MODS:
            await pg.evaluate(f"location.hash='{s}'"); await pg.wait_for_timeout(120)
            vis = await pg.evaluate(f"!!document.getElementById('s-{s}') && !document.getElementById('s-{s}').hidden")
            check(vis, f"No se muestra {s}")

        # Ejemplo: no pierde plata
        errs = await pg.evaluate("__T().checks().filter(c=>c[0]==='err'&&/equilibrio/.test(c[1])).length")
        check(errs == 0, "El ejemplo tiene una estimación debajo del equilibrio")

        # Excel
        await pg.evaluate("location.hash='empujamos'"); await pg.wait_for_timeout(150)
        cnt = "document.querySelector('#s-prod table.rows').querySelectorAll('tbody tr').length"
        before = await pg.evaluate(cnt)
        await pg.set_input_files("#xlFile", str(xlsx)); await pg.wait_for_timeout(800)
        await pg.click("#xlImp"); await pg.wait_for_timeout(300)
        after = await pg.evaluate(cnt)
        check(after == before + 2, f"Excel: esperaba {before + 2} filas, hay {after}")

        # Presentaciones
        await pg.evaluate("location.hash='cierre'"); await pg.wait_for_timeout(150)
        await pg.click("#bPPT"); await pg.wait_for_timeout(4000)
        size_c = await pg.evaluate("window.__b ? window.__b.size : 0")
        await pg.evaluate("window.__b=null"); await pg.click("#bAnexo"); await pg.wait_for_timeout(4000)
        size_i = await pg.evaluate("window.__b ? window.__b.size : 0")
        check(size_c > 50_000 and size_i > 20_000, f"PPTX: cliente {size_c} B, anexo {size_i} B")

        # Metodología por tipo
        res = {}
        for tipo in ["ecommerce", "servicios", "local", "personal"]:
            await pg.evaluate("location.hash='partida'"); await pg.wait_for_timeout(100)
            await pg.click("#bNew"); await pg.wait_for_timeout(300)
            if await pg.is_visible("#cfYes"): await pg.click("#cfYes"); await pg.wait_for_timeout(300)
            await pg.fill("#nvC", f"Prueba {tipo}"); await pg.click(f"[data-nvt={tipo}]"); await pg.click("#nvOk"); await pg.wait_for_timeout(300)
            check(await pg.evaluate("__T().S.tipo") == tipo, "Nueva no tomó el tipo elegido")
            await pg.evaluate("__T().go('base')"); await pg.wait_for_timeout(200)
            await pg.fill("[data-k=cliente]", f"Prueba {tipo}")
            id1 = await pg.evaluate("__T().S.id")
            await pg.fill("[data-k=cliente]", f"Prueba {tipo} renombrada")
            id2 = await pg.evaluate("__T().S.id")
            check(id1 == id2, "El ID cambió al renombrar")
            r = await pg.evaluate("""(()=>{const T=__T(),S=T.S,mix=T.funMix(0),meta=PLANES_META=T.PLANES[S.tipo].fun;
              T.setMes(0);T.armarMes(0);const ps=S.plan.pieces.filter(p=>p.j===0);ps.forEach(p=>p.estado='aprobada');
              const v=T.volMes(0),feedVol=['Reel','Carrusel','Carrusel dinámico','Estático','IA generativa','Coautoría'].reduce((a,f)=>a+v[f],0);
              const feedP=ps.filter(p=>p.formato!=='Historia').length;
              const C=T.calGen(0),fer=new Set(T.feriados(C.y).map(f=>f[0]));
              const bad=C.items.filter(i=>i.formato!=='Historia'&&!['Lanzamiento','Fecha','Serie'].includes(i.origen)&&!i.movida&&(!S.cont.dias.includes(new Date(C.y,C.m,i.dia).getDay())||fer.has(i.fecha))).map(i=>i.fecha);
              return {mix,meta,feedVol,feedP,bad}})()""")
            res[tipo] = r
            for k, v in r["meta"].items():
                check(abs(r["mix"].get(k, 0) - v) <= 8, f"{tipo}: {k} da {r['mix'].get(k)}% contra una meta de {v}%")
            check(r["feedP"] == r["feedVol"], f"{tipo}: {r['feedP']} piezas de feed contra un volumen de {r['feedVol']}")
            check(not r["bad"], f"{tipo}: piezas en días sin publicación o feriados: {r['bad']}")
        await b.close()

    if errors:
        print("Errores de JavaScript:", *errors, sep="\n  ")
    if fails:
        print("Fallas:", *fails, sep="\n  ")
    if errors or fails:
        sys.exit(1)
    print(f"OK · 13 temas de marca y plan, 8 vistas, Excel importado, PPTX cliente {size_c // 1024} KB y anexo {size_i // 1024} KB, metodología verificada en 4 tipos")


asyncio.run(main())
