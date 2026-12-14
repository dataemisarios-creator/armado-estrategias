# Protocolos y referencias usadas en la herramienta

De dónde sale cada número precargado, para que se pueda revisar y discutir.

## Semáforo de optimización (`SEM` en `src/app.js`)

Se lee cuando el anuncio cumplió el aprendizaje mínimo. **Rojo:** se corta. **Amarillo:** corre 3 días más. **Verde:** pasa a Escalado. La primera fila es el KPI de decisión.

### E-commerce: protocolo Meta Ads Atletic Services (ARS)

| KPI | Cortar | Observar | Graduar | Fuente |
|---|---|---|---|---|
| Costo por carrito | > $9.000 | $5.000 – 9.000 | < $5.000 | Protocolo |
| CTR saliente | < 1,5% | 1,5 – 2,5% | > 2,5% | Protocolo |
| CPC (enlace) | > $350 | $180 – 350 | < $180 | Protocolo |
| CPM | > $7.500 | $3.000 – 7.500 | < $3.000 | **Propuesta**: rango de la cuenta |
| Visita → carrito | < 1,5% | 1,5 – 3% | > 3% | Protocolo |
| Carritos en 7 días | < 8 | 8 – 20 | > 20 | Protocolo |
| Frecuencia | > 3 | 2 – 3 | < 2 | Protocolo |
| Hook rate (3 s) | < 20% | 20 – 30% | > 30% | **Propuesta** |

Aprendizaje mínimo: $45.000 o 10 carritos, y 5 días. No tocar por 72 h.

### Servicios / B2B: protocolo Meta Ads Click-to-WhatsApp, NyM y EB Home (USD)

| KPI | Cortar | Observar | Graduar |
|---|---|---|---|
| Costo por conversación | > 2,50 | 1,50 – 2,50 | < 1,50 |
| CTR | < 0,8% | 0,8 – 1,5% | > 1,5% |
| Tasa clic → conversación | < 20% | 20 – 40% | > 40% |
| Conversaciones en 7 días | < 15 | 15 – 50 | > 50 |
| Frecuencia | > 3 | 2 – 3 | < 2 |

Aprendizaje mínimo: USD 30 o 50 conversaciones, y 5 días. Excepción producto premium (ticket > $1.500.000 ARS): corte 3,00 y graduación 2,00.

### Local físico y marca personal

Todavía no hay protocolo de referencia. Los montos se definen con el histórico de cada cuenta. Pendiente: armar protocolo propio.

## Reglas fijas (`reglas()`)

- Estructura Testing ABO / Escalado CBO / Promos ABO.
- Escalado en escalones de hasta 20% por día.
- Fatiga: frecuencia mayor a 3 o caída de CTR de 30%. Se rota creativo, no audiencia.
- Sin descuentos apilados.
- Nomenclatura TST/ESC/PRM y UTMs.
- Cruce mensual de Meta contra la tienda o el CRM.

## Insights tomados del caso Clica (e-commerce)

- Mapa de narrativas: qué cuenta el anuncio y quién lo cuenta, con el ROAS de cada una. La prueba social real tuvo el mejor ROAS (7,1) con solo 4,6% de la inversión.
- Persona a cámara en el primer segundo: 26% de retención contra 15% sin persona.
- Founder mostrando un pedido real: ROAS cercano a 9.
- Unos 8 creativos nuevos por semana.
- Foco en el producto estrella.
- Eventos preparados: anuncios en pausa, rampa de hasta 20% por día, medición del piso de ventas después de cada evento.

## Estrategias leídas para definir los inputs

Atletic Q4 · EB Home y NyM Q4 · Lácteos Cavanelas Q4 · Monsa Minorista y Mayorista OND · Textil Valerio Q4 · Geely Dic · Emapi Q4 · Sakura Dic · Zontes General · Braulio OND · Luján Walk Q4.

Problemas que la herramienta busca evitar:
- texto de plantilla que no aplica al cliente
- estimaciones que no cierran
- metas sin base en resultados reales
- falta de ángulos, creadores y protocolo en la estrategia trimestral
