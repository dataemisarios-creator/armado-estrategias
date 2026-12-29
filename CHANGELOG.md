# Cambios







## v2.4 prueba · Comentarios de Nacho del 29/12

- Plan: el titular pasa a ser "Plan del trimestre." y el objetivo queda como línea debajo.
- Qué vendemos: el fee o precio es opcional (en mayoristas no hay precio fijo) y en servicios sale la columna "Propuesta del trimestre".
- Efemérides: una estrategia nueva arranca con los feriados nacionales del trimestre (los trasladables marcados para confirmar) y fechas generales (San Valentín, Día de la Madre, Halloween, Black Friday, Día de los Inocentes, etc.). Botón para sumar las del rubro con IA.
- Contenido rehecho y todo editable: la sugerencia del tipo de marca es solo un punto de partida. Orden nuevo: volumen por mes (con la columna Sugerido como referencia), días y horario, mix del funnel, pilares con peso en % o en piezas por mes (los demás se ajustan para sumar 100%) y ángulos por pilar, cada uno con los suyos y la opción de sumar propios. Quién hace cada formato se puede cambiar. Las series fijas ya no vienen cargadas por defecto.
- Mes: Inspiraciones va primero. Piezas se agrupa por pilar en el orden de la estrategia y no repite el ángulo en la tarjeta.
- Resultados sale de la navegación por ahora.

## v2.3 prueba · Inspiraciones de contenido y guiones

- Las inspiraciones dejan de ser cuentas de referencia en Marca: pasan a ser **contenidos concretos del mes**, en una pestaña propia de Mes.
- Se cargan pegando links o importando la planilla semanal (columna LINK y, si están, FECHA, FORMATO, PILAR, HOOK y DESCRIPCIÓN; la fecha ubica cada una en su mes).
- **Leer:** una sola corrida del conector IG Scrapper para todos los links sin leer, opcionalmente con transcripción del audio. Guarda cuenta, texto, vistas, me gusta, duración y transcripción. TikTok no se lee: se describe a mano.
- **Armar guion:** la IA arma el guion para la marca con la estructura de guiones de Emisarios (objetivo, formato, target, estructura narrativa, entorno, ganchos, CTA, trend, producción, duración, responsable, guion escena por escena y qué toma de la original). El método se puede reemplazar por las instrucciones de la skill de guiones y queda guardado para todo el equipo.
- **Pasar al mes** suma el guion como tema en la estrategia del mes; al bajar a piezas, el guion entra en "Cómo se produce".
- **Descargar guiones (Excel)** con la estructura de la planilla de guiones.

## v2.2 prueba · UX de Marca y Plan (agente UX) y jornadas obligatorias

- Mergeada la rama `v3-ux` del agente de UX (informe en docs/informe-ux-v3.md): una sola lista de obligatorios (`REQ`), validación al salir del campo, lo opcional plegado, resumen de Marca con un único "Completar", resumen del Plan con tira de meses Llega / No llega, Presentación como cierre en 5 pasos, accesibilidad y celular.
- Las jornadas de contenido de cada mes pasan a ser obligatorias para presentar y aparecen en el resumen del Plan.
- "Es la primera estrategia de la cuenta" apaga los obligatorios del trimestre anterior.

## v2.1 prueba · Jornadas, inspiraciones y estrategia del mes

- Sale Inicio: la herramienta arranca en Marca.
- **Jornadas y quién aparece** (Marca): jornadas de contenido por mes con quién las hace, generadores, qué resuelven y cuántas piezas dejan, con resumen por mes. Las jornadas de Audiovisual siguen pasando reels y carruseles a Audiovisual.
- **Inspiraciones** (Marca): cuentas y publicaciones de Instagram por mes o para todo el trimestre, con "qué tomamos". Se leen con el conector de Instagram (Apify) y quedan las publicaciones que más rindieron.
- **Estrategia del mes** (Mes, primera pestaña): la bajada como en las estrategias de Emisarios: contenidos e historias del mes, fuentes (jornadas, proyectos, productos, fechas, inspiraciones) y una tabla por etapa del funnel con %, formatos y temas por pilar y ángulo. Los temas se cargan a mano o los propone la IA a partir de las jornadas y las inspiraciones leídas. "Bajar a piezas y calendario" es opcional y pasa cada tema a la idea de una pieza.
- "Hacé otra así" con el mes siguiente sin armar suma un tema a su estrategia.

## v2.0 prueba · Más simple y más visual (rama v2-dinamica)

Inspirada en la referencia de Instagram y en la auditoría de UX (informe en la conversación).
- **5 pantallas:** Inicio, Marca, Plan, Mes y Resultados, en lugar de 4 áreas, 6 pasos y 13 subsecciones. Cada tema de la estrategia es una página corta con una línea de explicación.
- **Inicio:** saludo, caja para guardar ideas o links (banco de ideas), accesos rápidos, números grandes, "Lo que sigue" según el estado y el rol (Diseño y Audiovisual ven su semana, con los creativos de pauta), y las próximas publicaciones.
- **Marca:** mapa con el % de lo que sabemos en cada tema y un panel para completarlo.
- **Plan:** objetivo y números en una tabla por mes (meta, estimado por pauta y equilibrio, con aviso si no cierra), contenido con funnel en una barra, pauta con reparto en una barra, y la barra "Lista para presentar".
- **Mes:** calendario con panel "Este mes" y siguiente paso; la tabla repetida debajo del calendario se fue; los mixes quedan plegados; Pauta pasa a ser una pestaña del mes.
- **Resultados:** contra la meta (seguidores, alcance, publicadas) y tablero Repetir / Seguir probando / No repetir con "Hacé otra así" y "¿Por qué no funcionó?".
- **Reglas nuevas:** no se aprueban piezas de feed sin idea; la ficha arranca por la idea; "Proponer ideas con IA" pasa al frente; "Nueva" pide cliente y tipo de marca; la estrategia no se aprueba con datos obligatorios faltantes; funnel con tolerancia ±8.
- Estilo con los degradados de marca, vidrio, números grandes y animaciones suaves; contraste corregido en modo oscuro.

## v1.4 · Comentarios de Gonza y Nacho (25/12)

- **Planes de contenido por proyecto.** "Lanzamientos" pasa a "Proyectos y lanzamientos": tipos nuevos Campaña, Serie y Evento, además de N1, N2 y cápsula. Cada proyecto tiene estado (en desarrollo, terminado, archivado), su curva de piezas por etapa con qué significa cada etapa, y los botones "Sumar al plan del mes" y "Ver sus piezas". En Piezas, el agrupado por defecto es por proyecto, cada grupo cambia de estado ahí mismo, los archivados se ocultan y hay "+ Proyecto nuevo".
- **Chequear la instancia anterior.** En Punto de partida se elige la estrategia del trimestre anterior del mismo cliente y se compara: objetivo, foco, inversión, volumen, pilares, proyectos, meses cerrados y aprendizajes de cada cierre, que se pueden traer a la lectura. En Contenido, cada mes avisa si el anterior no está cerrado o dejó piezas sin aprobar. "Duplicar al siguiente trimestre" guarda de dónde sale.
- Punto de partida lo edita solo la PM. Feedback opcional y no invasivo al pasar de paso.
- Objetivos: sin columna Etapa ni email marketing. Números del negocio: solo ticket, margen e inversión publicitaria por mes (sin fee ni costos variables).
- Pauta: varios eventos de optimización (el primero es el principal); el costo objetivo y la columna de resultados cambian con el evento; las ventas se estiman desde la inversión; sin "Detalle del objetivo" ni tasa carrito → compra.
- Plan base: la PM define el volumen de feed por mes y los pilares se eligen ahí con chips (sugeridos por tipo). Días, horarios y series quedan plegados con un resumen.
- "Narrativa" pasa a "ángulo" en toda la herramienta. Se sacan los tips con nombres de clientes.

## v1.3 · 21/12/2026 · Menos redundancia, IA generativa y Diseño
- **Formato nuevo: IA generativa** (imagen o video hecho con IA a partir de fotos reales). Cuenta como feed, entra en los planes base (e-commerce 2, servicios 1, local 1 por mes), lo hace Diseño y la IA de ideas sabe cómo proponerlo.
- **"Quién la hace" reemplaza a "Producción"**: Social, Diseño, Audiovisual, Cliente y Creador. Sale solo del formato (estáticos, carruseles e IA los hace Diseño; reels, Social; coautorías, el creador) y las jornadas de rodaje pasan piezas a Audiovisual. Se sacó la tabla de producción por mes, que repetía el reparto. Equipo con Diseño y Audiovisual; la vista Producción filtra por quién la hace, muestra a la persona y la suma al CSV de Trello.
- **Piezas más simples**: una línea de resumen en lugar de 5 tarjetas, tarjetas que se abren con un clic y muestran solo formato, fecha, quién la hace, pilar, ángulo e idea; agrupadas por quién la hace. La ficha tiene arriba formato, quién la hace, pilar y ángulo, y pliega mes, día fijo, plataformas, campaña y destino. Estado con acciones claras (aprobar, pedir cambios, descartar). Un solo chequeo del mes (piezas y calendario).
- **Estrategia en 6 pasos**: Creadores y diversidad pasó a Lineamientos de contenido.
- **Se sacó lo repetido**: el bloque Redes de Lineamientos (las plataformas y cómo se adapta el contenido quedan en Datos base); "Lo que no decimos" (pasa a Reglas de la cuenta); "Qué cuenta en este trimestre" de cada pilar; las metas del funnel duplicadas (se editan en la tabla del mix); las barras de pilares y la semana tipo repetidas en el plan base; las narrativas creativas por mes (los ángulos salen de los pilares y de los creativos de pauta); el volumen semanal de creativos; "Qué reutilizamos del orgánico" (se decide cada mes en Pauta); una sola caja de aclaraciones por paso.
- Personalidad y tono pasaron a Marca y posicionamiento. Las reglas fijas de pauta y los tipos de lanzamiento quedan plegados.
- Pilares: la pregunta y cómo se mide quedan plegados en una línea.
- Reparto del plan base por necesidad de cada pilar, para que los formatos con una sola pieza no se acumulen en el mismo pilar.

## v1.2.1 · 21/12/2026 · Correcciones de la verificación
- Crítico: las piezas con "/" en el pilar se perdían al guardar. Ahora cada pieza se guarda con una clave segura y su ID real adentro.
- La copia del navegador ya no se pisa al abrir el ejemplo, y "Recuperar mis cambios" suma solo lo que cambiaste vos, sin borrar lo de otros partners.
- Dos partners en la misma sección o en la misma pieza: se fusiona campo por campo; solo si tocan el mismo campo queda la versión de quien guarda y se avisa.
- La serie del plan base se reemplaza al cambiar de tipo de marca.
- Abrir una versión nueva pide ser la PM; al aprobar se guarda una copia de la versión.
- Lineamientos figura completo recién cuando alguien lo revisa; el año se puede escribir con contenido armado; un solo selector de mes; estado de guardado visible en celular; el feedback del equipo se lee en el mismo diálogo.
- Test nuevo tests/sync_test.py: guardado, recarga y fusión entre dos partners con una base simulada que valida rutas como la real.

## v1.2 · 21/12/2026 · Auditoría: guardado, ciclo mensual, áreas y metodología
Cambios a partir de la auditoría independiente (38 hallazgos).
- **Guardado entre partners**: una ficha por sección y una por pieza, con autor y hora; cambios de otros en vivo; aviso si dos editan lo mismo; ID fijo por estrategia; se abre desde la base y la copia del navegador solo se ofrece si quedó algo sin subir; confirmación antes de "Nueva" o de abrir otra.
- **Navegación**: Estrategia (7 pasos), Contenido (Piezas, Calendario, Producción), Pauta y Resultados. Estado de pasos calculado (sin "Marcar como lista"). Barra lateral con meses en las áreas mensuales. Menú de áreas en celular.
- **Ciclo mensual real**: se arma solo el mes que empieza; los otros muestran el volumen previsto. Los ajustes del cierre se aplican como capa del mes y no cambian la estrategia. Estrategia aprobada y congelada por versión.
- **Roles**: solo la PM aprueba; el resto pide aprobación. Bandeja "Para revisar" y @menciones en comentarios.
- **Pauta**: creativos exclusivos en su propia lista con estado, fuera del plan y del calendario; presupuesto por campaña y por anuncio; nombre de anuncio generado; CSV para Meta.
- **Metodología**: planes base recalibrados para cumplir su meta de funnel; ángulos por tipo de marca; series que no superan el volumen; el calendario evita feriados; ejemplo con números que cierran; error si la estimación queda debajo del equilibrio.
- **Resultados**: cruce por link, mínimo 3 publicaciones para sacar conclusiones, coautorías en CSV.
- **Trimestre anterior desde Ops** (inversión, resultados, costo, ROAS, seguidores, alcance). Cambiar de trimestre con contenido armado duplica la estrategia con los aprendizajes.
- **Presentación**: deck para el cliente sin lo interno y anexo interno aparte.
- **Se sacó**: Comunidad, el modal automático de feedback, el paso Email e influencers (email pasó a Objetivos), datos de la cuenta de 90 días en Inversión, ticket y margen duplicados, la vista previa del calendario sin plan, los ajustes repetidos en el plan, el estado por proyecto, los botones Clientes y Reportes, la comparación de % de piezas contra % de inversión y los "me gusta".
- **Accesibilidad y UI**: modo claro fijo, h1 por pantalla, etiquetas en campos de tablas, diálogos con Esc y foco, contraste en etiquetas de producción, agenda por defecto en celular.
- Tests: 7 pasos y 5 vistas, presentaciones, y metodología por tipo (mix contra meta, volumen, días y feriados).

## v1.1 · 21/12/2026 · Ciclo mensual y resultados
- Módulo nuevo "Mes a mes": la estrategia sigue siendo trimestral y cada mes se arma, se cierra y alimenta al siguiente.
- Cierre del mes: qué pasó en la cuenta (cambios y novedades), feedback del cliente, métricas de cada publicación traídas de Ops (o subidas en CSV o Excel), cruce automático de cada publicación con su pieza del plan, rendimiento por pilar, formato y día (100 = promedio de la cuenta), aprendizajes sugeridos y conclusiones del equipo.
- Armado del mes siguiente: el cierre propone ajustes (mover piezas hacia el pilar y el formato que mejor rindieron, pasar las piezas que no salieron) y la PM elige cuáles aplicar. Se regenera solo ese mes y se conservan las piezas trabajadas.
- La IA usa lo aprendido del mes anterior (novedades, feedback, aprendizajes y mejores publicaciones) al proponer ideas.
- Escaneo del perfil: últimos 90 días de la cuenta en Ops, rendimiento por formato, día y horario, y las 6 publicaciones que más rindieron con su link.

## v1.0 · 19/12/2026 · Metodología Emisarios de calendarización
- Plan base por tipo de marca (e-commerce, servicios/B2B, local físico, marca personal) en tres niveles: Base, Estándar e Intensivo. Carga volumen por formato, ráfagas, pilares con peso, reparto pilar × formato por afinidad, ángulos, mix del funnel, días, horario, semana tipo y una serie fija.
- Al elegir el tipo de marca en una estrategia nueva, el plan base se carga solo. Si ya hay contenido, se aplica desde Plan de contenido con confirmación.
- Pilares nuevos: Casos y resultados, El local y la experiencia, Autoridad / opinión, Vida y proceso.
- Semana tipo editable (rol de cada día) en los ajustes del plan.
- El calendario ubica las piezas con las reglas de la metodología (rol del día, sin pilar ni venta seguidos, semanas parejas, semana de cobro, ráfagas junto a la venta) y muestra el motivo de cada día en la agenda.
- Chequear calendario suma: pilares seguidos, ventas seguidas, huecos sin feed y piezas fuera de su rol.
- docs/metodologia-calendario.md: la metodología completa (también como skill).

## v0.9 · 19/12/2026
- Calendario: las piezas se arrastran y se sueltan en otro día del mes. La pieza queda con día fijo, pasa de mes si hace falta y se marca con un borde violeta.
- Agenda: cada pieza tiene "Mover al" con selector de fecha (sirve también en celular, donde no hay arrastre).
- Si la fecha cae fuera del trimestre, avisa y no mueve nada.

## 0.8 · 19/12/2026
Con los comentarios de Gonzalo y la mirada de Ops:
- Datos base en bloques: cliente y período, carpeta de Drive obligatoria, tipo de marca, plataformas contratadas, equipo con roles extra, personalidad y tono.
- Productos y fechas cambia según el tipo de marca (verticales de servicio, locales, servicios).
- Modelos comparables en Research; objetivos de redes por plataforma; información y moodboard por lanzamiento.
- Plan: ajustes de publicación dentro del módulo, vista Publicaciones / Historias, objetivo de cada historia, agrupar por campaña, pilar, formato o producción, filtros por producción y plataforma, estado de cada proyecto, plataformas por pieza, referencias e imágenes, pieza final, desarrollada, quién aprobó, mejorar redacción con IA y Chequear plan.
- Calendario: vista Mes y Agenda, filtro por plataforma, feriados nacionales, mix del funnel y de pilares, Chequear calendario, descarga para Google Calendar (.ics) y fichas que se abren desde el calendario.
- Comunidad: muro público con comentarios de piezas, feedback de la herramienta y publicaciones para el equipo, con me gusta y respuestas. Pedido de feedback al cerrar cada etapa y botón Dejar feedback.

## 0.7 · 16/12/2026
- Objetivos de redes sociales (seguidores, alcance, reproducciones, interacción, guardados, clics, mensajes) con base y meta por mes.
- Números del negocio: contribución por venta, CPA máximo, ROAS de equilibrio, facturación de equilibrio y para ganar, y resultado con las ventas estimadas.
- Historias en el plan: cada una como pieza, convencional o ráfaga, con placas y guion. Ráfagas por mes en el plan de contenido.
- Filtro por formato en el plan y en el calendario; el calendario muestra ideas y guiones.
- Módulo Pauta: elegir piezas del calendario o del plan, sumar los creativos pedidos para pauta, campaña, ubicación, narrativa y botón por pieza.

## 0.6 · 16/12/2026
- Módulo Plan de contenido entre la estrategia y el calendario: piezas generadas desde la estrategia, ideas con IA, edición, estados (propuesta, aprobada, con cambios, descartada) y aprobación por pieza o por mes.
- Comentarios públicos por pieza con autor, y "Aplicar comentarios con IA" con cambios campo por campo.
- El calendario se arma con las piezas aprobadas del plan.
- Inputs nuevos: días de publicación, horarios, capacidad semanal del equipo y series fijas.

## 0.5 · 16/12/2026
Inputs más completos, tomando la estructura de la estrategia de contenido de Zontes (Gonzalo):
- Pilares con sus propios ángulos, pregunta que responden, etapa del funnel y métrica. Mix del funnel calculado contra meta.
- Lanzamientos como secuencia (N1, N2, cápsula) con fechas desde el día 0.
- Tipo de producción por pieza (formato corto, audiovisual, IA, material del cliente, UGC) y jornadas de rodaje.
- Creadores por nivel, criterios de elección y reglas del brief. Los ángulos de pauta pasan a llamarse narrativas creativas.
- Reglas de la cuenta y "qué funciona en la categoría"; el borrador de IA se revisa contra las prohibiciones.
- Efemérides con tipo, prioridad y pieza; fechas que no tomamos; cobertura de eventos E1/E2.
- Formatos nuevos: carrusel dinámico, coautoría e historias en secuencias.
- Módulo Calendario generado desde la estrategia, con descarga CSV y slides en la presentación. Barra de módulos tipo Ops.

## 0.4 · 13/12/2026
- Crear la presentación directo en Google Slides, en la carpeta de Drive del cliente.
- Traer los comentarios del cliente desde Google Slides.
- Adjuntar el research (PDF, Word, PPT o link de Drive): la IA completa los campos.
- Elección de redes en el plan de contenido.
- Se quitó "Copiar inputs (JSON)".

## 0.3 · 13/12/2026
- Rediseño paso a paso: 13 pasos en 5 etapas, un paso por pantalla, barra Anterior / Siguiente.
- Aclaraciones de la PM en cada paso, con opción de mostrarlas al cliente.
- Importación del Excel de productos del cliente.
- Paso nuevo: Creativos para pauta.

## 0.2 · 13/12/2026
- Protocolo en formato semáforo con CPM, CTR, frecuencia y hook rate.
- Objetivos de campaña y evento de optimización seleccionables.

## 0.1 · 13/12/2026
- Primer piloto: inputs por sección, borrador con IA y descarga de PPTX con la marca Emisarios.
