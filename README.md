# Armado de estrategias · Emisarios®

Herramienta interna para armar las **estrategias trimestrales** de los clientes. La PM, social y paid completan los inputs por pasos. La IA redacta los textos y la estrategia se crea como **Google Slides** en la carpeta del cliente para que el cliente la comente.

> Estado: **piloto** (diciembre 2026). Primer uso real: estrategias de enero 2027.
> Versión publicada: artifact de Claude "Armado de estrategias · Piloto".

---

## Cómo funciona

Cuatro áreas, como en Ops: **Estrategia** (trimestral), **Contenido**, **Pauta** y **Resultados** (mensuales). La estrategia se aprueba y queda congelada; lo mensual se arma encima sin cambiarla.

### Estrategia: 6 pasos

El estado de cada paso se calcula solo (completo, en curso o sin empezar). No hay que marcarlos a mano.

| Paso | Responsable | Qué se carga |
|---|---|---|
| 1. Punto de partida | PM + Paid | Datos base (cliente, tipo de marca, equipo con Diseño y Audiovisual, redes y cómo se adapta el contenido, Drive), trimestre anterior (los números se traen de Ops; se escribe la lectura) y research (se adjunta y la IA completa) |
| 2. Objetivos y números | PM | Objetivo de negocio, foco y meta por mes, email (opcional), objetivos de redes por mes, números del negocio (ticket y margen se cargan solo acá) |
| 3. Qué empujamos | PM + Social | Productos o servicios (Excel o a mano), fechas comerciales y lanzamientos con su secuencia Sombra → Revelación → Ruta → Respaldo |
| 4. Lineamientos de contenido | Social | Plan base del tipo de marca, días de publicación, semana tipo, series, pilares y ángulos, mix del funnel, y creadores por nivel (matriz opcional). Cantidades, reparto y quién hace cada pieza quedan plegados en "Ajuste fino" |
| 5. Pauta del trimestre | Paid | Inversión y estimación por mes, estructura de campañas, creativos para pauta y protocolo |
| 6. Pendientes y presentación | PM | Pendientes, borrador con IA, presentación para el cliente (Google Slides o PPTX) y anexo interno aparte, y aprobación de la estrategia |

### Contenido (mensual)

Selector de mes con estado (Por armar, Armado, Cerrado) y tres vistas:
- **Piezas**: cada mes se arma cuando está por empezar, con el volumen de la estrategia y los ajustes que propuso el cierre del mes anterior. Social ajusta, el equipo comenta (con @menciones) y la PM aprueba; el resto pide aprobación. La bandeja "Para revisar" junta pedidos de aprobación, menciones y cambios pedidos.
- **Calendario**: se arma solo con las piezas aprobadas, con la metodología Emisarios (semana tipo, sin pilar ni venta seguidos, evita feriados). Se arrastran piezas a otro día. Descarga .ics y CSV.
- **Producción**: cola de producción por semana, filtrable por quién la hace (Social, Diseño, Audiovisual, Cliente, Creador) con la persona del equipo y si ya tiene pieza final. Descarga CSV para importar en Trello.

### Pauta (mensual)

Plan de pauta del mes: piezas aprobadas que van a pauta y creativos exclusivos (con su propio estado, fuera del plan orgánico), campaña, ubicación, narrativa, botón, presupuesto estimado por anuncio y nombre de anuncio generado. Descarga CSV para Meta y encendido y apagado de promos.

### Resultados (mensual)

Cierre del mes: novedades, feedback del cliente, métricas de cada publicación traídas de Ops (o CSV), cruce con las piezas del plan (por link cuando existe), rendimiento por pilar, formato y día, aprendizajes y ajustes propuestos para el mes siguiente. Escaneo del perfil: últimos 90 días por formato, día y horario.

### Guardado entre partners

Cada sección de la estrategia y cada pieza se guardan como documentos separados (`estrategias/{id}/s/{sección}` y `estrategias/{id}/piezas/{pieza}`), con quién y cuándo. Los cambios de otros partners llegan en vivo; si dos personas cambian la misma sección, queda la versión de quien guardó último y se avisa. El ID de la estrategia es fijo (no depende del nombre del cliente). Al abrir, se lee siempre la base; la copia del navegador solo se ofrece si quedaron cambios sin subir.

Cada paso tiene un bloque plegado de **aclaraciones de la PM**. La IA lo toma como prioridad al redactar. Si la PM marca "mostrar al cliente", sale en la presentación.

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
