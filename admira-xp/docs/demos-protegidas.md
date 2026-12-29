# Demos protegidas / Protected demos

«Carlos, 29-dic-2026: hay que proteger todas las demos» · v.29.12.2026.r2.13:14

## ES

Todas las demos (el gemelo /admira-xp/, también incrustado, los Xpacios, las Xperiencias, el inventario y el resto de demos) y sus archivos piden iniciar sesión con la cuenta Google de Admira. Sin sesión se va al login y, tras entrar, se vuelve a la misma página. Mientras www.xpaceos.com siga en GitHub Pages, sus páginas protegidas se abren en la misma ruta de www.admira.store. Sin sesión solo quedan la portada de xpaceos.com y la documentación /mcp/.

### Qué pide sesión
- Carpetas enteras, página y assets (`DEMO_PREFIXES` en `functions/_perimetro.js`): `/admira-xp`, `/xpacios`, `/xperiencias`, `/inventario`, `/inventari`, `/mobiliario`, `/data/xpacios`, `/Xcaixa`, `/Xsuperman`, `/altadis`, `/arcade`, `/cpm`, `/lenovo`, `/nvidia`, `/robot`, `/scan`, `/eras`, `/assets/generator`, `/assets/kiosko-demo.mjs`, `/assets/taza-demo.mjs`; en xpaceos las copias locales de `/suite/` salvo `loader.js`; en admira.store, `/objeto` y `/portaventura`.
- Sin sesión: 302 a `/auth/login?return_to=…`. Con sesión: `x-robots-tag: noindex, nofollow`; páginas `private, no-store`, assets `private, no-cache`.
- El vídeo de referencia de Cafetería · Mesas IA solo se enlaza dentro de su página protegida.

### Qué sigue sin sesión y por qué
- Portada de www.xpaceos.com y sus assets comunes (`/assets/`, `lead-form.*`, `data/clientes-mapeo.json`). La de admira.store sigue privada.
- `/auth/*`, `favicon.ico`, `robots.txt`, `sitemap.xml`, `llms.txt`, `version.json`, `404.html`.
- `/mcp/`: documentación para agentes; mcp.admira.store lee `galaxia.json` y `llms.txt`.
- `/avatar-ask`: proxy del cerebro del avatar.
- APIs que se autentican solas (`SELF_GUARDED_APIS`; en admira.store también `/objeto/stream-deck/api`, `/supercomputer/api`, `/supercomputer/pc-cocina/api`, `/api/reproduccion`).
- `SHARED_DEMO_ASSETS`: módulos de interfaz de la barra común; medios que emite la programación de admira.tv (`/admira-xp/media/starbucks-5839`, `/admira-xp/music`, `/admira-xp/assets/videos`); cuerpos base del worker de Pixeria (`/admira-xp/assets/people/matrix-walk`); fotos de referencia del ITIL de Yokup (`/inventario/starbucks/references.json` y `photos/`).

### www.xpaceos.com
GitHub Pages no ejecuta el perímetro. `scripts/paquete-publico.mjs` (repo xpaceos) sustituye cada página protegida y `/auth/login` por un salto a www.admira.store conservando ruta, parámetros y ancla, y deja fuera los assets de las demos. La solución definitiva es apuntar el CNAME `www` a `xpaceos.pages.dev`.

### Límites
- Los repositorios de GitHub son públicos y los despliegues antiguos de `*.pages.dev` conservan la política anterior.
- Los iframes de otros sitios ya no muestran las demos: la cookie es `SameSite=Lax`.
- Pendiente: ayuda del servidor xpaceos-mcp.

## EN

Every demo (the /admira-xp/ twin, embedded too, Xpaces, Xperiences, the inventory and all other demos) and its files require signing in with an Admira Google account. Without a session you go to sign-in and then return to the same page. While www.xpaceos.com stays on GitHub Pages, its protected pages open at the same path on www.admira.store. Only the xpaceos.com homepage and the /mcp/ documentation stay open without a session.

- Whole demo folders, pages and assets, are listed in `DEMO_PREFIXES`. Anonymous requests get a 302 to `/auth/login?return_to=…`; signed-in responses are private and noindex.
- Still open: the xpaceos.com homepage and shared assets, auth routes, robots/sitemap/llms/version/favicon/404, `/mcp/`, `/avatar-ask`, self-guarded APIs and the few `SHARED_DEMO_ASSETS` used by the common shell, admira.tv playback, the Pixeria worker and Yokup ITIL.
- On GitHub Pages, `scripts/paquete-publico.mjs` swaps protected pages for a hop to www.admira.store and drops demo assets.
- Limits: public GitHub repos, older `*.pages.dev` deployments, cross-site iframes. Pending: xpaceos-mcp server help.
- Tests: `tests/demos-protegidas.test.mjs`.
