# Cómo proponer cambios

1. Creá una rama: `git checkout -b mejora/nombre-corto`.
2. Editá en `src/` (no en `dist/`).
3. Armá y probá:
   ```bash
   python3 build.py
   python3 tests/smoke_test.py
   cd dist && python3 -m http.server 8000
   ```
4. Commiteá `src/` y `dist/` juntos, con un mensaje que diga qué cambia para el usuario. Ejemplo: "Protocolo: agrega KPI de ThruPlay para marca personal".
5. Abrí un Pull Request y sumá a Nacho como revisor.
6. Una vez aprobado, se publica `dist/index.html` en el artifact (ver README).

## Criterios

- **Texto en español rioplatense**, con voseo, como el resto de la herramienta. Títulos terminados en punto.
- **Marca Emisarios:** paleta negro `#161616`, violeta `#9966FF`, lila y blanco; tipografía Public Sans. No sumes colores nuevos.
- **Datos guardados:** si cambiás la forma del estado (`blank()`), asegurate de que los borradores viejos se sigan abriendo. `renderAll()` completa lo que falta.
- **Valores de referencia:** si cambiás un número del semáforo, actualizá `docs/protocolos-y-referencias.md` con la fuente.
- Nada de credenciales ni datos privados de clientes en el código ni en los ejemplos.
