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

## Tiempo

| Fecha | Paso | Inicio | Fin | Horas | Notas |
|---|---|---|---|---|---|
| 26/11/2026 | Paso 1a — scaffold local | — | — | — | Completado: build verde, tokens generados. Falta medir horas reales |
| 26/11/2026 | Paso 1b — deploy vacío | — | — | — | Publicado: https://demo-barberia-norte.pages.dev (200, CSS con tokens) |

## Incidentes

| Fecha | Qué pasó | Resolución |
|---|---|---|
| 26/11/2026 | GitHub Actions no arranca: `The job was not started because your account is locked due to a billing issue` | Pendiente: revisar `github.com/settings/billing`. Plan B: gate local (`npm run ship`) |
| 26/11/2026 | wrangler tomaba el `name` del `package.json` (`@buenpuerto/...`) y lo rechazaba | Se agregó `wrangler.jsonc` con `name` válido |

## Pendientes

- [ ] Quitar `noindex` del placeholder al terminar el Paso 3
- [x] Cuenta Cloudflare creada y wrangler autorizado
- [x] Repo creado y primer push: `github.com/francosalva/buenpuerto`
- [x] Proyecto Pages `demo-barberia-norte` creado y deploy publicado: https://demo-barberia-norte.pages.dev
- [x] Repo público confirmado (creado público)
- [ ] Elegir fuentes OFL definitivas (Paso 2/4)
- [ ] Definir dirección de arte y nombre final de la marca ficticia
