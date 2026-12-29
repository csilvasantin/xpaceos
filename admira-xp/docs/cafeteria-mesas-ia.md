# Cafetería · Mesas IA / Café · AI Tables

Carlos, 29-dic-2026 · v.29.12.2026.r1.12:37

## ES

Xperiencia simulada de XpaceOS en una cafetería estándar (basada en la escena de la Cafebrería). La IA sobre las cámaras de seguridad existentes marca cada mesa en verde (libre), rojo (ocupada) o naranja (por recoger), avisa al móvil si una mesa lleva 5 minutos sin atender, estima qué mesa se libera antes cuando hay cola y resume las horas punta de la semana.

### Identidad y URLs
- Local: `demo-cafeteria-mesas-ia` · proyecto y circuito `admiraxperience`.
- Acceso: solo con sesión iniciada, escena y vídeo (Carlos, 29-dic-2026: hay que proteger todas las demos).
- Escena: https://www.xpaceos.com/xpacios/cafeteria-mesas-ia/?project=admiraxperience&circuit=admiraxperience&venue=demo-cafeteria-mesas-ia&quality=better
- Modo demo: https://www.xpaceos.com/xpacios/cafeteria-mesas-ia/?project=admiraxperience&circuit=admiraxperience&venue=demo-cafeteria-mesas-ia&quality=better&modo=demo
- Accesos: combo Xpacio › Admira › Cafetería · Mesas IA, índice `/xpacios/` y menú de opciones de la Cafebrería.

### Parámetros y comandos
- `?modo=demo` (también `?demo=1`): vídeo de referencia en el lateral, sincronizado con la escena.
- `?paso=<id|1-7>`, `?t=<segundos>`, `?pausa=1`, `?lang=es|en`.
- Pasos: resumen, llegada, alerta, recoger, cola, analitica, camaras.
- Experto: `/mododemo [on|off]`, `/paso <id|1-7>`.

### Implementación
- `xpacios/cafeteria-mesas-ia/guion.mjs`: guion puro; todo el estado sale del segundo `t`.
- `escena.mjs`: reutiliza `/inventario/cafebreria/scene.glb` y el visor común `life-renderer`. La redistribución de mesas es solo de este local; la Cafebrería y su distribución guardada no cambian.
- `mesas.mjs`: interfaz y sincronía. API en `window.XpaceMesasIA`.
- Vídeo: se enlaza el asset `1798542610488-fbn3cu` de stock.admira.store; no se copia al repo y solo se carga en modo demo.
- El local se añade en `admira-xp/scripts/central-project-client.mjs` (`LOCAL_VENUES`) solo si el catálogo ya trae el proyecto Admira.

### Límites y pendiente
- Es una simulación: no hay cámaras reales, ni avisos push reales, ni datos reales.
- Pendiente: alta en el registro central de admiranext.com y en la ayuda del servidor xpaceos-mcp.

## EN

Simulated XpaceOS Xperience in a standard café (built on the Cafebrería scene). AI on existing security cameras marks each table green (free), red (taken) or orange (to clear), alerts the phone when a table waits 5 minutes unattended, estimates which table frees up first when there is a queue and sums up the week’s peak hours.

- Venue `demo-cafeteria-mesas-ia`, project and circuit `admiraxperience`. Same URLs as above. Scene and video require a signed-in session.
- Params: `?modo=demo` (side reference video, synced), `?paso=<id|1-7>`, `?t=<seconds>`, `?pausa=1`, `?lang=es|en`.
- Expert: `/demomode [on|off]`, `/step <id|1-7>`.
- Reuses the Cafebrería GLB and the shared viewer; the original Cafebrería is untouched. The video is linked from Admira stock and loads only in demo mode.
- Simulation only: no real cameras, push alerts or data. Pending: central registry entry on admiranext.com and xpaceos-mcp server help.
