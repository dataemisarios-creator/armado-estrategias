#!/usr/bin/env python3
"""Guardado entre partners con una base simulada (tests/mock_db.js, rutas validadas como la real).
- Una estrategia nueva se guarda y vuelve completa al recargar (piezas con "/" en el pilar incluidas).
- Dos partners editan la misma sección y la misma pieza en campos distintos: se fusiona sin perder nada.
Uso: python3 build.py && python3 tests/sync_test.py
"""
import asyncio, sys, tempfile, threading, functools, http.server, socketserver
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parent.parent
HOOK = "window.__T=()=>({S,go,save});"
async def main():
    s = (ROOT / "dist" / "index.html").read_text(encoding="utf-8"); i = s.index("const LOGO_N="); j = s.index("\n", i)
    f = Path(tempfile.mkdtemp()) / "index.html"; f.write_text(s[:j] + "\n" + HOOK + s[j:], encoding="utf-8")
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(f.parent))
    handler.log_message = lambda *a: None
    srv = socketserver.TCPServer(("127.0.0.1", 0), handler); threading.Thread(target=srv.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{srv.server_address[1]}/index.html"
    fails, errs = [], []
    async with async_playwright() as p:
        b = await p.chromium.launch(); ctx = await b.new_context(viewport={"width": 1300, "height": 900})
        await ctx.add_init_script(path=str(ROOT / "tests" / "mock_db.js"))
        A = await ctx.new_page(); A.on("pageerror", lambda e: errs.append(str(e)))
        await A.goto(url + "#partida"); await A.wait_for_timeout(1200)
        await A.click("#bNew"); await A.wait_for_timeout(200)
        await A.fill("#nvC", "Estudio Contable Ríos"); await A.click("[data-nvt=servicios]"); await A.click("#nvOk"); await A.wait_for_timeout(300)
        await A.evaluate("__T().go('plan')"); await A.click('[data-armar="0"]'); await A.wait_for_timeout(3500)
        n0 = await A.evaluate("__T().S.plan.pieces.length")
        await A.wait_for_function("document.getElementById('saveSt').textContent.startsWith('Guardado')", timeout=30000)
        B = await ctx.new_page(); B.on("pageerror", lambda e: errs.append(str(e)))
        await B.add_init_script("sessionStorage.setItem('uid','u2')")
        await B.goto(url + "#partida"); await B.wait_for_timeout(2000)
        nb = await B.evaluate("__T().S.plan ? __T().S.plan.pieces.length : 0")
        if nb != n0: fails.append(f"El segundo partner ve {nb} piezas de {n0}")
        for pg in (A, B): await pg.evaluate("__T().go('lineamientos')")
        await A.wait_for_timeout(300)
        for pg in (A, B): await pg.evaluate("document.querySelectorAll('[data-k=\"cont.capacidad\"]').forEach(x=>{const d=x.closest('details');if(d)d.open=true})")
        await A.fill('[data-k="cont.capacidad"]', "5"); await B.fill('[data-k="cont.horario"]', "Feed a las 9")
        for pg in (A, B): await pg.evaluate("document.activeElement.blur()")
        await A.wait_for_timeout(5000)
        for name, pg in (("A", A), ("B", B)):
            v = await pg.evaluate("[__T().S.cont.capacidad,__T().S.cont.horario]")
            if v != ["5", "Feed a las 9"]: fails.append(f"Misma sección: {name} quedó con {v}")
        pid = await A.evaluate("__T().S.plan.pieces[0].id")
        await A.evaluate(f"(()=>{{const p=__T().S.plan.pieces.find(x=>x.id==={pid!r});p.titulo='Título A';p.ed=true;__T().save(false)}})()")
        await B.evaluate(f"(()=>{{const p=__T().S.plan.pieces.find(x=>x.id==={pid!r});p.idea='Idea B';p.ed=true;__T().save(false)}})()")
        await A.wait_for_timeout(1800)
        for name, pg in (("A", A), ("B", B)):
            v = await pg.evaluate(f"(()=>{{const p=__T().S.plan.pieces.find(x=>x.id==={pid!r});return [p.titulo,p.idea]}})()")
            if v != ["Título A", "Idea B"]: fails.append(f"Misma pieza: {name} quedó con {v}")
        await A.wait_for_function("document.getElementById('saveSt').textContent.startsWith('Guardado')||document.getElementById('saveSt').textContent.startsWith('Actualizado')", timeout=30000)
        await A.reload(); await A.wait_for_timeout(3500)
        v = await A.evaluate("[__T().S.cliente,__T().S.plan.pieces.length,__T().S.cont.capacidad,__T().S.cont.horario]")
        if v != ["Estudio Contable Ríos", n0, "5", "Feed a las 9"]: fails.append(f"Al recargar: {v}")
        await b.close()
    if errs: print("Errores de JavaScript:", *errs, sep="\n  ")
    if fails: print("Fallas:", *fails, sep="\n  ")
    if errs or fails: sys.exit(1)
    print(f"OK · guardado y recarga de {n0} piezas, fusión entre dos partners en sección y pieza")
asyncio.run(main())
