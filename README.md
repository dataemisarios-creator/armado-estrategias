# Armado de estrategias · Emisarios®

Herramienta interna para armar las **estrategias trimestrales** de los clientes. La PM, social y paid completan los inputs por pasos. La IA redacta los textos y la estrategia se crea como **Google Slides** en la carpeta del cliente para que el cliente la comente.

> Estado: **piloto** (diciembre 2026). Primer uso real: estrategias de enero 2027.
> Versión publicada: artifact de Claude "Armado de estrategias · Piloto".

---

## Cómo funciona

14 pasos agrupados en 5 etapas, más el calendario que se genera desde la estrategia. Cada paso tiene responsable y se marca como "lista".

| Etapa | Paso | Responsable | Qué se carga |
|---|---|---|---|
| Cliente | Datos base | PM | Cliente, trimestre, moneda, tipo de marca, equipo, carpeta de Drive |
| | Trimestre anterior | PM + Paid | Resultados reales, qué funcionó y qué no (obligatorio) |
| | Research | PM | Se adjunta el research armado y la IA completa los campos. Qué funciona en la categoría y reglas de la cuenta (prohibiciones, qué es convertir, cómo se escriben los productos) |
| Plan | Objetivos | PM | Objetivo de negocio y foco y meta por mes |
| | Productos y fechas | PM | Excel de productos del cliente o carga a mano; efemérides y eventos con tipo, prioridad y pieza; fechas que no tomamos; cobertura de eventos E1/E2 |
| | Lanzamientos | PM + Social | Tipo (N1 modelo nuevo, N2 nueva versión, cápsula) y día 0: arma la secuencia Sombra → Revelación → Ruta → Respaldo con fechas |
| Contenido | Plan de contenido | Social | Redes, piezas por formato (incluye carrusel dinámico, coautorías e historias en secuencias), pilares con sus ángulos, pregunta, etapa de funnel y métrica, reparto en cantidades, mix del funnel contra meta, tipo de producción y jornadas de rodaje |
| | Diversidad creativa | Social + Paid | Creadores por nivel (directa, periférica, medios, embajador, UGC), criterios y reglas del brief, narrativas creativas y matriz |
| Pauta | Inversión | Paid | Objetivos de campaña, evento de optimización, margen, inversión y estimación por mes |
| | Creativos para pauta | Paid + Diseño | Volumen, tipo, formato y origen de los creativos exclusivos de pauta |
| | Protocolo | Paid | Semáforo cortar / observar / graduar por KPI, aprendizaje mínimo, encendido y apagado por evento |
| Cierre | Email e influencers | PM | Email marketing, influencers, conexión contenido–pauta |
| | Pendientes | PM | Pendientes del cliente con responsable y fecha (obligatorio) |
| | Borrador y presentación | PM | Redactar con IA, crear en Google Slides, traer comentarios del cliente |

**Plan de contenido (módulo):** convierte el reparto de la estrategia en piezas concretas (lanzamientos, fechas, series fijas y el resto por pilar), con pilar, ángulo, formato, producción y destino. La IA propone ideas; el equipo edita, comenta (comentarios públicos en la colección `comentarios`) y la PM aprueba. "Aplicar comentarios con IA" propone cambios campo por campo y la persona elige cuáles usar. "Actualizar desde la estrategia" regenera solo lo que no se trabajó.

**Pauta (módulo):** paid elige qué piezas del calendario o del plan van a pauta y suma los creativos pedidos en Creativos para pauta, con campaña (TST, ESC, PRM), ubicación, narrativa y botón.

**Calendario (módulo):** se arma solo con las piezas aprobadas del plan (sin plan, muestra una vista previa) con el reparto por pilar y formato, los ángulos, los tipos de producción, los lanzamientos y las fechas. Se descarga en CSV y sale en la presentación. Es el primer módulo pensado para Ops.

Cada paso tiene un bloque de **aclaraciones de la PM**. La IA lo toma como prioridad al redactar. Si la PM marca "mostrar al cliente", sale en la presentación.

### Tipos de marca

E-commerce · Servicios / B2B (incluye mayorista por WhatsApp) · Local físico · Marca personal. Se puede sumar un tipo secundario.
El tipo define los KPIs sugeridos, el evento de optimización y los valores de referencia del semáforo.

### Reglas que la herramienta aplica sola

- Las **estimaciones** de pauta se calculan con la fórmula inversión ÷ costo objetivo × tasa de conversión × ticket. Así no quedan números que no cierran.
- Con el **margen bruto** calcula el CPA máximo y el ROAS de equilibrio. El margen es obligatorio en e-commerce.
- El **encendido y apagado** de cada evento (D-3, D-1, D+1, D+7) sale de las fechas cargadas.
- **Avisos:** marca pilares que no suman lo planificado, estructuras de campaña que no dan 100%, ROAS estimados mayores a 8 o por debajo del de equilibrio, y pasos sin completar.

---

## Estructura del repo

```
src/
  template.html   esqueleto HTML (barra superior, layout, pie)
  styles.css      estilos con la marca Emisarios (Public Sans, negro/blanco/violeta)
  app.js          toda la lógica: catálogos, pasos, cálculos, IA, PPTX, Drive
assets/           logos de Emisarios (se incrustan en el build)
dist/index.html   archivo final autocontenido (lo que se publica)
build.py          arma dist/index.html desde src/ y assets/
tests/            prueba automática (Playwright)
docs/             referencias de protocolos y decisiones
```

**Se edita en `src/`, nunca en `dist/`.** Después de cada cambio:

```bash
python3 build.py
```

### Dónde tocar cada cosa (en `src/app.js`)

| Querés cambiar… | Buscá |
|---|---|
| Tipos de marca, KPIs sugeridos, evento por defecto | `const TIPOS` |
| KPIs y valores del semáforo por tipo | `const SEM` |
| Pilares con sus ángulos, funnel, pregunta y métrica | `PIL_LIB` |
| Narrativas creativas de pauta | `ANGULOS` |
| Niveles de creadores | `CRE_TIPOS`, `CRE_NIV` |
| Tipos de producción | `PRODS` |
| Secuencias de lanzamiento | `SEQ` |
| Reglas prohibidas que se chequean | `PROHIB` |
| Generación del calendario | `function calGen()` |
| Redes, plataformas, objetivos y eventos de pauta | `REDES`, `PLATS`, `OBJS`, `EVENTOS` |
| Tipos y orígenes de creativos para pauta | `CP_TIPOS`, `CP_ORIG` |
| Orden y agrupación de pasos | `PHASES`, `SECS` |
| Campos de cada paso | `R.<paso>` (ej. `R.pauta`, `R.proto`) |
| Reglas fijas del protocolo | `function reglas()` |
| Avisos de "Antes de generar" | `function checks()` |
| Prompt de la IA que redacta | `async function redactar()` |
| Prompt de la IA que lee el research | `async function researchFill()` |
| Diseño y orden de las slides | `function buildPptx()` |
| Datos de ejemplo | `function ejemplo()` |

---

## Probar en local

```bash
python3 build.py
cd dist && python3 -m http.server 8000
# abrir http://localhost:8000
```

Fuera de Claude funciona todo el formulario, los cálculos, la importación de Excel y la lectura de archivos de research. Hay cuatro cosas que **solo funcionan publicado en Claude**, porque usan capacidades del artifact:

| Capacidad | Para qué |
|---|---|
| `db` | Guardar y abrir borradores compartidos (colección `estrategias`, un documento por cliente y trimestre) |
| `sample` | IA: redactar el borrador y completar campos desde el research |
| `downloads` | Descargar el PPTX |
| `mcp` → Google Drive (`create_file`, `read_file_content`) | Crear la presentación en Google Slides, leer el research por link y traer comentarios |

En local, los borradores quedan solo en el `localStorage` del navegador.

Prueba automática (necesita `pip install playwright && playwright install chromium`):

```bash
python3 build.py && python3 tests/smoke_test.py
```

## Publicar una versión nueva

El artifact necesita un solo archivo HTML. Para publicar, pedile a Claude en el chat del proyecto que publique `dist/index.html` en el artifact "Armado de estrategias · Piloto". Si sumás una capacidad nueva, por ejemplo otro conector, Claude tiene que declararla antes de publicar.

## Librerías externas (CDN, versiones fijas)

- PptxGenJS 3.12.0: genera el PPTX
- SheetJS (xlsx) 0.18.5: lee el Excel de productos
- pdf.js 3.11.174, mammoth 1.6.0, JSZip 3.10.1: leen el research. Se cargan solo cuando hacen falta.
- Public Sans (Google Fonts)

## Seguridad y datos

- No cargues contraseñas ni accesos de clientes en ningún campo: los borradores los ve todo el equipo que tenga acceso al artifact.
- El Excel de productos y los archivos de research se leen en el navegador; no se suben a ningún servidor. Lo que sí se guarda en el borrador es el texto extraído del research (hasta 30.000 caracteres), para que la IA lo use al redactar.

Más detalle en [`docs/`](docs/).
