# Informe UX · Armado de estrategias (rama `v3-ux`).

Recorrí la herramienta como una PM que arma una estrategia nueva de punta a punta: Nueva → Marca → Plan → Presentación. Lo hice en 1300×900 y en 390×844, en modo claro y oscuro. La audité con cuatro skills: Web Interface Guidelines de Vercel (WIG), UI/UX Pro Max (UUPM), Frontend design de Anthropic (FD) y Marca Emisarios (manda sobre las otras). Hice tres rondas de implementar, capturar y corregir.

Las capturas están en `/home/claude/ux-agent/shots/`:
- `antes-*`: punto de partida;
- `r1-*`, `r2-*`, `r3-*`: rondas;
- `despues-*`: versión final.

En los nombres, `dl` es escritorio claro, `lm` es celular claro y `dd` es escritorio oscuro. `*-d-*` y `*-m-*` son el flujo Nueva con estrategia vacía.

---

## 1. Qué encontré.

### El objetivo se cumple, pero la guía no
Marca y Plan juntan todo lo que necesita una estrategia de Emisarios. El problema era que la PM no sabía **qué frena y qué no**.

- **Había tres definiciones distintas de "obligatorio"** (UUPM *Required Indicators*; WIG *Errors inline next to fields*).
  - Los asteriscos estaban puestos a mano con `req:1`.
  - `checks()` pedía otra lista.
  - El porcentaje del mapa (`NODOS`) medía otra cosa.
  - Ejemplos: "Qué no funcionó" y "Propuesta de valor" llevaban asterisco pero no frenaban la aprobación. Una estrategia nueva mostraba 10% en el anillo y "Faltan 5 datos" en el lateral (`antes-d-nueva-despues.png`).
- **El resumen del plan se contradecía.** Decía "Lista para presentar · Sin avisos" mientras dos meses no llegaban a la meta (`antes-dl-planq.png`). La barra de estado era *sticky* y tapaba las tarjetas, y el toast se le encimaba.
- **El mapa de la marca repetía la misma lista tres veces:** en el lateral, en los nodos y en el panel derecho. El diagrama radial no agregaba información (FD: *structure is information*).
- **Los formularios largos no tenían jerarquía.** Research, Objetivos y Pauta mostraban todo con el mismo peso: 14 eventos de optimización, 10 objetivos de campaña, tablas de comparables (UUPM *Progressive disclosure*, *Overwhelm upfront*).
- **No había validación en línea.** El error aparecía recién en Presentación y sin link al campo (UUPM *Inline Validation: validate on blur*, *Error Placement + aria-describedby*).
- **Presentación no se leía como un cierre.** Tenía cinco bloques sin orden: pendientes, "Antes de generar", pasos 1-2-3, aclaraciones y aprobar. Además, el texto "faltan N datos" de aprobar quedaba viejo porque no se recalculaba (UUPM *Progress Indicators*).
- **Ayudas largas.** Varias tenían tres o cuatro líneas. Por ejemplo, Paso 1 de IA y Tipo de marca. "Obligatoria: … *" repetía el asterisco.
- **Accesibilidad (WIG, WCAG 2.2 AA):**
  - no había *skip link*;
  - el toast tenía estilos en línea y no tenía `aria-live`;
  - `#saveSt` no avisaba cambios;
  - los inputs no tenían `name` ni `autocomplete="off"`;
  - los grupos de chips no tenían `role="group"` con etiqueta;
  - en `ideabox`, `input:focus{outline:none}` (Inicio, que no toqué);
  - faltaban `theme-color` y `preconnect` de las fuentes.
- **Celular:**
  - el estado de guardado desaparecía, porque `.st` y `#bSave` quedaban ocultos: la PM no sabía si se guardó (UUPM *Submit Feedback*);
  - el selector "Abrir estrategia…" se cortaba en "Ab";
  - la barra de abajo partía "Volver al resumen" en dos líneas;
  - la tabla del protocolo era ilegible.
- **Marca:**
  - el fondo de página usaba un radial que no está en el manual (la marca permite solo los tres degradados y el resplandor);
  - "Aprobar la estrategia" no terminaba en punto;
  - el encabezado de la tabla decía "Mensajes estimadas".

### Lo que funciona y dejé igual
El modal Nueva, el anillo como progreso, los tipos de marca como tarjetas, el semáforo del protocolo y la importación de Excel.

---

## 2. Qué cambié y por qué.

### 2.1 Una sola fuente de obligatorios (`REQ`)
`REQ` lista los 13 datos que frenan la presentación (12 si no es e-commerce). Cada uno tiene paso, campo, etiqueta y mensaje. De ahí salen:
- el asterisco y `aria-required` de `fi`/`ta`, que ya no usan `req:1` a mano;
- el estado de cada paso en el lateral ("falta 1", ✓) y el chip de la cabecera ("Faltan 3 datos obligatorios"), que se actualizan en vivo;
- la barra segmentada del lateral: un segmento por obligatorio, con "Faltan N datos para presentar";
- los errores de `checks()` y, con eso, el botón Aprobar.

**Agregué como obligatorios** "Resultados", "Qué no funcionó" y "Propuesta de valor". Ya tenían asterisco y son parte del método.

### 2.2 Campos
- Etiqueta en negrita, con `*` (necesario para presentar) u "opcional" en gris.
- Ayuda en una línea debajo. La leyenda "* necesario para presentar" aparece una vez por paso.
- **Validación al salir del campo.** Un obligatorio vacío se marca en rojo con el mensaje "Completalo para poder presentar la estrategia.", más `aria-invalid` y `aria-describedby`. Se limpia apenas escribís.
- **"Siguiente" no bloquea**, porque la PM puede no tener el dato todavía. Avisa con un toast qué quedó pendiente en ese paso.
- **Lo opcional va plegado en `mas()`** y el resumen muestra cuánto hay cargado ("Otros roles · 1", "Más reglas · 3 cargadas"). Lo que plegué: tipo secundario, adaptación por red, otros roles, números secundarios del trimestre anterior, comparables, reglas de texto, objetivos y eventos de pauta no elegidos, y la explicación de la IA.
- Placeholders con "…", `type="url"` en la carpeta de Drive y `name`/`autocomplete` en todos los campos.

### 2.3 Marca: "Lo que sabemos de X."
Reemplacé el mapa radial por:
- **Una cabecera con el anillo de obligatorios** ("2 de 10"), el titular "Faltan 8 datos de la marca." y **un único botón principal** "Completar: Carpeta de Drive". El botón lleva directo al campo: cambia de paso, abre el plegable, hace scroll y pone el foco.
- **Una lista de los seis pasos.** Cada fila tiene número o ✓, una barra de cuánto está cargado (detalle) y su estado (Falta N, Listo, Empezado, Sin cargar). Debajo dice "Para presentar falta:", con un link a cada campo.

Con el recorrido automático de una PM nueva, siguiendo solo el botón principal, completó los 10 obligatorios de la marca en 16 acciones, sin buscar nada (`/home/claude/uxtools/walk.py`).

### 2.4 Plan: resumen en 10 segundos
- **El titular es el objetivo del trimestre.** Si está vacío, dice "Todavía no hay objetivo del trimestre." con un link para escribirlo.
- **Una barra de estado coherente, no sticky**, con tres estados:
  - "Faltan N datos" (rojo);
  - "Se puede presentar, con un aviso" (amarillo), que nombra los meses donde la pauta no llega a la meta;
  - "Lista para presentar" (verde).

  Ese mismo aviso ahora también está en `checks()`, así Presentación dice lo mismo que el resumen.
- **Cuatro números del trimestre:** inversión, meta, lo que estima la pauta (▲▼ y % de la meta) y costo máximo por venta / ROAS de equilibrio.
- **Una tira de tres meses.** Cada mes tiene foco, meta, estimación, "para no perder", una barra de estimación contra meta y la etiqueta Llega / No llega con flecha y color.
- **Contenido y Pauta en una frase cada uno.** Ejemplo: "16 piezas de feed y 40 historias por mes, en 6 días de publicación." Debajo van las barras de funnel y de estructura.

### 2.5 Presentación como cierre
- **"Antes de presentar."** al principio: qué frena, con un link a cada campo, y los avisos que no frenan plegados.
- **Cinco pasos numerados, en el orden real:** pendientes del cliente, redactar con IA, crear la presentación, traer comentarios, aprobar. El número de Aprobar va en violeta.
- **El texto y el estado de Aprobar se recalculan en vivo.**

### 2.6 Pasos y navegación
- La cabecera dice "Marca · paso 2 de 6", el título con punto y el lead en una línea. Abajo: "Lo completa: PM + Paid", el chip de obligatorios y la leyenda.
- La barra de abajo dice "Siguiente: Público y marca →". En celular dice solo "Siguiente →" y el botón de feedback se oculta.
- El lateral muestra el número de cada paso, ✓ y "faltan N" en color de atención. Agregué "Resumen de la marca" y "Resumen del plan".
- Un paso sin obligatorios queda ✓ solo cuando su detalle está completo. Antes, "Qué vendemos y fechas" salía ✓ en una estrategia vacía porque el preset carga efemérides.

### 2.7 Celular
- La cabecera entra en una línea: logo, área, "Abrir…" y Nueva. El estado de guardado pasa a una segunda línea chica.
- El semáforo del protocolo se muestra como tarjetas por KPI, con las etiquetas Cortar, Observar y Graduar.
- La barra de abajo tiene dos botones del mismo ancho.

### 2.8 Marca, accesibilidad y tema
- Fondo de página liso (`--bg`). El degradado #2 y el resplandor quedan solo en las cabeceras destacadas.
- Agregué `theme-color`, `preconnect`, *skip link*, `#main` enfocable, toast con clase y `aria-live`, y `#saveSt` con `role="status"`.
- Grupos de chips con `role="group"` y etiqueta. Gráficos simples con `role="img"` y `aria-label`.
- `touch-action: manipulation`. En oscuro, las opciones de los `select` tienen fondo explícito.
- Todo el color nuevo usa variables. El modo oscuro está revisado en `despues-dd-*`.

---

## 3. Capturas antes/después.

| Pantalla | Antes | Después |
|---|---|---|
| Marca, resumen (ejemplo) | `shots/antes-dl-mapa.png` | `shots/despues-dl-mapa.png` |
| Marca, estrategia nueva | `shots/antes-d-nueva-despues.png` | `shots/despues-d-vacio-mapa.png` |
| Cliente y equipo | `shots/antes-dl-base.png` | `shots/despues-dl-base.png` |
| De dónde venimos (vacío) | `shots/antes-d-vacio-prev.png` | `shots/despues-d-vacio-prev.png` |
| Público y marca | `shots/antes-dl-research.png` | `shots/despues-dl-research.png` |
| Validación en línea | — | `shots/r2-d-validacion.png` |
| Objetivo y números | `shots/antes-dl-obj.png` | `shots/despues-dl-obj.png` |
| Pauta | `shots/antes-dl-pauta.png` | `shots/despues-dl-pauta.png` |
| Plan, resumen | `shots/antes-dl-planq.png` | `shots/despues-dl-planq.png` |
| Plan, resumen vacío | `shots/antes-d-vacio-planq.png` | `shots/despues-d-vacio-planq.png` |
| Presentación | `shots/antes-dl-cierre.png` | `shots/despues-dl-cierre.png` |
| Presentación con faltantes | — | `shots/r2-d-cierre-nueva.png` |
| Protocolo en celular | `shots/antes-lm-proto.png` | `shots/despues-lm-proto.png` |
| Oscuro, Plan | `shots/antes-dd-planq.png` | `shots/despues-dd-planq.png` |

---

## 4. Lo que propongo para Mes y Resultados (no lo implementé).

1. **Jornadas de contenido en Marca o Plan.** Propongo un bloque "Jornadas de contenido." dentro de *Quién aparece*, o como primer bloque de *Contenido*. Sería una tabla con mes, cantidad de jornadas y generador de contenido. Si lo sumás al modelo, agregalo a `REQ` como obligatorio para que frene la presentación: `{s:"crea",k:"cont.jornadas",…}`. El resumen del plan puede mostrarlo en la frase de Contenido: "… en 4 jornadas con Martín y Flor."
2. **Inspiraciones como input del mes.** Mismo patrón que el research:
   - un bloque "Inspiraciones del mes." con un campo de link y una lista de tarjetas (miniatura, cuenta, formato, pilar sugerido);
   - el botón "Leer con Instagram Scraper" llena las tarjetas;
   - el plan del mes se arma por pilar × formato, con 1–2 inspiraciones asignadas a cada combinación.

   Sin piezas individuales: una grilla de pilares en filas y formatos en columnas, con el número de piezas y la inspiración. Es la "bajada general" que querés.
3. **Mes con el mismo esqueleto que Marca y Plan:**
   - cabecera con estado ("Falta asignar 3 inspiraciones");
   - un único botón principal;
   - lo demás plegado.

   El cajón de piezas, la curaduría con IA y el banco de ideas pueden quedar como "detalle" plegado o salir.
4. **Resultados:** que el titular sea la conclusión, no el tema (regla del manual de reportes). Por ejemplo: "Enero cerró 12% arriba en alcance, con la misma inversión." Las tres columnas Repetir / Seguir probando / No repetir están bien. Sumaría que "Hacé otra así" cree directamente una inspiración para el mes siguiente.
5. **Primera estrategia de la cuenta.** Hoy "De dónde venimos" es obligatorio y una cuenta nueva no tiene trimestre anterior. Propongo un checkbox "Es la primera estrategia de la cuenta" (`S.prev.primera`) que apague esos cuatro `REQ` con `when:()=>!S.prev.primera`.
6. **Pendientes sin tocar en Mes:**
   - los mosaicos de formato `.f-*` usan degradados que no son del manual;
   - el `ideabox` de Inicio quita el foco (`outline:none`).

   Si Inicio sale, se van solos.

---

## 5. Archivos y funciones que toqué (para mergear).

**`src/template.html`:**
- `theme-color` y `preconnect`;
- *skip link*;
- `#main` con `tabindex`;
- toast con clase y `aria-live`;
- `#saveSt` con `role="status"`;
- título;
- "Abrir…".

**`src/styles.css`:** solo agregué un bloque al final ("v3 · UX de Marca y Plan" y siguientes). No borré reglas viejas: las nuevas las pisan. Clases nuevas:
- campos: `fl`, `rq`, `op`, `ferr`, `bad`, `mas`;
- estados y lateral: `segbar`, `ctx-st`, `own.miss/ok`, `who`, `legend`;
- resúmenes: `mk-*` (Marca) y `pq-*`, `pqm*` (Plan);
- Presentación: `pasos`, `ready`, `rd-h`;
- otras: `toast`, `skip`, `cbx`, `acts`, `drop-row`, `reglas-l`.

**`src/app.js`:**

| Zona | Qué cambió |
|---|---|
| `fi`, `ta`, `se` | Reescritas. Ahora `isReq()` decide el asterisco. Agregué `name`, `autocomplete`, `aria-*` y `o.opt`. Nuevos helpers `fattr`, `flab`, `fmsg` y `mas()` (con `MAS_OPEN`, que recuerda qué plegables están abiertos). |
| `rows` | Solo el checkbox: clase `cbx` en lugar del estilo en línea. |
| `R.base`, `R.prev`, `R.research`, `R.obj`, `R.pend`, `R.gen` | Reescritas. **Mismos `data-k` e ids** (`xlFile`, `rFile`, `rLink`, `negBox`, `socv_*`, `prevEstBox`, `bAI`, `bPPT`, `bAnexo`, `bSlides`, `bCom`, `aiBox`…). |
| `R.pauta`, `R.proto` | Retoques de texto. En Pauta, los objetivos y eventos no elegidos quedan plegados. |
| `wrapBlocks` | Un bloque inicial sin controles va suelto, sin tarjeta. |
| `renderStep` | Cabecera nueva y chip en vivo (`reqChip`). En `cierre`, diseño propio: "Antes de presentar" más `.pasos`. Aprobar se arma con `apr()` y `aprTxt()`. |
| `renderSide` | Lateral nuevo (barra segmentada, `stepInfo`). Actualiza en vivo los chips y el botón Aprobar. "Siguiente: <paso>". |
| `#bNext.onclick` | Toast con los obligatorios que quedaron pendientes. |
| `checks()` (**fuera de las dos listas**) | Las ocho primeras líneas de error se reemplazan por `REQ.filter(...)`. Suma el aviso "la pauta estima menos que la meta" por mes. |
| `derive()` (**fuera de las dos listas**) | Solo la línea que pinta `#checks`: frenos con link al campo y avisos plegados. |
| `listDrafts()` | Solo el texto de la primera opción: "Abrir (N)…". |
| Bloque nuevo antes de `R.mapa` | `REQ`, `reqOn`, `isReq`, `reqOf`, `reqMiss`, `reqAll`, `stepInfo`, `fieldEl`, `markField`, `goField`, `falta`. Agregué escuchas de `data-gofield`, de `focusout` (validación) y de `input` (limpieza). |
| `R.mapa`, `R.planq` | Reescritas. |

No toqué R.plan, R.cal, R.prodq, R.mes, armarMes, planGen, R.cont, R.crea, R.inicio ni el modelo de datos. Para mergear, los posibles roces son `checks()` y la línea de `derive()`. Si cambiás los campos obligatorios en el modelo (por ejemplo, las jornadas), alcanza con agregarlos a `REQ`.

**Pruebas:** `python3 tests/smoke_test.py` y `python3 tests/sync_test.py` pasan.

**Herramientas de captura** (fuera del repo):
- `/home/claude/uxtools/shots.py`: capturas por vista;
- `/home/claude/uxtools/nueva.py`: flujo Nueva;
- `/home/claude/uxtools/walk.py`: recorrido guiado y validación.
