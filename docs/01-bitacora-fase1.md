# Bitácora — Fase 1

Registro de tiempo, decisiones e incidentes. Se actualiza al cerrar cada paso.

## Presupuesto

Objetivo: **0 USD**. Nada de dominio, Claude Pro, APIs pagas ni servicios con tarjeta.

## Decisiones de la Fase 1

| Fecha | Decisión | Motivo |
|---|---|---|
| 26/11/2026 | Astro 7 (7.4.13) con checkpoint al final del Paso 2 | Evitar deuda técnica; si el modelo free pierde más de 3 h por APIs, bajar a Astro 5 pinned |
| 26/11/2026 | Demo indexable + aviso de demostración en el footer | Permite SEO ≥90 sin margen cero |
| 26/11/2026 | CTA de turnos a número ficticio configurable | El dueño contacta prospectos; no se capturan leads |
| 26/11/2026 | Sin workspaces de UI/sections | Menos fricción de configuración con modelo free |
| 26/11/2026 | Repo público | Actions ilimitados, 0 USD |
| 26/11/2026 | Versiones exactas, sin `^` | Un minor nuevo no puede romper el build a mitad de semana |
| 26/11/2026 | Pages clásico con `--force` en vez de la delegación a Workers | Mantiene `*.pages.dev` y evita configurar `workers.dev`; revisar migración en Fase 4 |
| 26/11/2026 | Sin adapter de Cloudflare: el build es 100 % estático | Un adapter convierte el sitio en Worker y agrega superficie de falla sin darnos nada a cambio |
| 26/11/2026 | Fuentes self-hosted con `@fontsource-variable` (Inter + Fraunces) | 0 USD, sin pedidos a Google, sin salto de layout; el navegador baja solo el subset latino |
| 26/11/2026 | Gate local `npm run ship` mientras GitHub Actions está bloqueado | Contraste + build obligatorios antes del deploy; nada se publica si un chequeo falla |
| 26/11/2026 | CTA de turno visible en la cabecera también en móvil | Es la acción principal del negocio; esconderla dentro del menú cuesta turnos |
| 26/11/2026 | Fotos de Unsplash descargadas al repo, no enlazadas en caliente | Licencia libre y sin costo; el sitio no depende de un servicio externo y Astro las convierte a webp |
| 26/11/2026 | Galería y equipo sin fotos de personas reales identificables como clientes | La marca es ficticia: no se asocia una cara real a un negocio inventado |
| 26/11/2026 | Se elimina la página `kitchen-sink` al empezar el QA | Tenía 19 anclas rotas y ya cumplió su función; la home real la reemplaza como catálogo |

## Tiempo

| Fecha | Paso | Inicio | Fin | Horas | Notas |
|---|---|---|---|---|---|
| 26/11/2026 | Paso 1a — scaffold local | — | — | — | Completado: build verde, tokens generados. Falta medir horas reales |
| 26/11/2026 | Paso 1b — deploy vacío | 19:01 | 19:05 | 0,1 h | Publicado: https://demo-barberia-norte.pages.dev (200, CSS con tokens) |
| 26/11/2026 | Paso 2 — tokens + componentes base | 19:06 | 19:20 | 0,25 h | 6 componentes, kitchen-sink en producción, gate local probado (positivo y negativo) |
| 26/11/2026 | Paso 3 — home real | 19:20 | 19:34 | 0,25 h | 5 secciones, indexable, Lighthouse 100/100/100, CTA móvil corregido |
| 26/11/2026 | Paso 4 — fotos y secciones faltantes | 22:10 | 22:25 | 0,25 h | Galería con 4 fotos, testimonios y FAQ; 16 variantes webp generadas |
| 26/11/2026 | Paso 4b — corrección de galería | 22:25 | 22:34 | 0,15 h | Fotos alineadas a altura fija; se reemplazaron 2 fotos con marcas ajenas |
| 26/11/2026 | Paso 5a — QA estático | 22:34 | 22:40 | 0,1 h | `html-validate`, placeholders y links con anclas dentro del gate |
| 26/11/2026 | Paso 5b — QA de navegador | 22:40 | 22:44 | 0,1 h | Playwright + axe en 360/768/1440: consola, overflow, imágenes y accesibilidad |

## Incidentes

| Fecha | Qué pasó | Resolución |
|---|---|---|
| 26/11/2026 | GitHub Actions no arranca: `The job was not started because your account is locked due to a billing issue` | Pendiente: revisar `github.com/settings/billing`. Plan B: gate local (`npm run ship`) |
| 26/11/2026 | wrangler tomaba el `name` del `package.json` (`@buenpuerto/...`) y lo rechazaba | Se agregó `wrangler.jsonc` con `name` válido |
| 26/11/2026 | wrangler/astro agregó solo `@astrojs/cloudflare`, el script `generate-types` y `worker-configuration.d.ts`, convirtiendo el build en Worker | Se revirtió `package.json`, `astro.config.mjs` y `tsconfig.json`; el build volvió a `output: static` |
| 26/11/2026 | GitHub Actions sigue bloqueado por billing | Gate local activo; CI queda escrito y se reactiva sin tocar código |
| 26/11/2026 | Unsplash bloquea la API interna y el scraping (`Checking your browser`) | Se abrió la búsqueda en el navegador real y se extrajeron las URLs desde el DOM; las fotos se descargaron al repo |
| 26/11/2026 | `linkinator` no valida anclas (`#seccion`) | Se agregó un chequeo propio contra los `id`; encontró 19 anclas rotas en `kitchen-sink` y 1 rota a propósito en la prueba negativa |
| 26/11/2026 | `html-validate` rechazaba los teléfonos con espacios normales | `phoneDisplay` usa espacios no separables; el número ya no se corta en dos líneas |
| 26/11/2026 | `axe` falla si la página se crea con `browser.newPage()` | Se usa `browser.newContext()` por viewport; el chequeo se validó inyectando una imagen sin `alt` |

## Pendientes

- [x] Quitar `noindex` del placeholder al terminar el Paso 3 (la home ya es indexable)
- [x] Cuenta Cloudflare creada y wrangler autorizado
- [x] Repo creado y primer push: `github.com/francosalva/buenpuerto`
- [x] Proyecto Pages `demo-barberia-norte` creado y deploy publicado: https://demo-barberia-norte.pages.dev
- [x] Repo público confirmado (creado público)
- [x] Elegir fuentes OFL definitivas: Inter + Fraunces, self-hosted (Paso 2)
- [x] Gate local probado: token de contraste roto → deploy cancelado; token restaurado → deploy publicado
- [x] Dirección de arte: papel cálido, tinta, latón; Fraunces + Inter
- [x] Secciones del plan §20.1 que faltan: galería, testimonios, FAQ (Paso 4)
- [x] Fotos con licencia (Unsplash) para la galería, guardadas en el repo (Paso 4)
- [ ] Si el dueño pasa fotos propias: reemplazar `src/assets/fotos/` y actualizar `CREDITOS.md`
- [ ] Pipeline de QA completo: falta Lighthouse CI con umbrales (Paso 5c)
- [x] Revisar responsive real en móvil (Playwright 360 px: sin scroll horizontal)
- [x] Borrar `/kitchen-sink/` (se eliminó en Paso 5a)
- [ ] Reactivar GitHub Actions cuando se destrabe el billing (cargar `CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID`)
