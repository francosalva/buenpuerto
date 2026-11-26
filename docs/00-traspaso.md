# Traspaso de proyecto — Agencia digital

> **Última actualización:** 26/11/2026
> **Estado:** Fase 0 cerrada. Fase 1 lista para empezar. Todavía no se escribió código.
> **Marca:** **Buen Puerto · Estudio Digital**
> **Dominio:** pendiente de compra, no bloqueante (ver §4.2).

---

## 0. Cómo usar este documento

Este archivo es **la memoria del proyecto**. Cualquier agente o persona que retome el trabajo debe leerlo completo antes de responder o escribir código.

Reglas:

1. Si algo no está acá, no es una decisión: es una idea suelta.
2. Cuando se cierre una decisión, se agrega a §3 con fecha y motivo.
3. No se reescribe el plan desde cero: se actualiza.
4. Al empezar una fase nueva, se actualiza la sección "Estado actual" (§19).

---

## 1. El dueño del proyecto

- Vive en **Santa Fe Capital, Argentina**. Mercado inicial: su ciudad. A largo plazo: otras ciudades y países.
- **Conocimientos:** HTML, CSS, Python básico, C++ y POO. Sabe leer código, pero **no ha desarrollado proyectos grandes ni sabe mantenerlos**.
- **Modelo de trabajo:** los sitios web **los construye una IA**; él dirige, verifica y vende. No es el programador.
- **Herramientas actuales:** Windows, OpenCode, DeepSeek V4.1 Flash Free (gratuito).
- **Tiempo disponible:** ~8 h/día (≈40-56 h/semana). Dedicación full-time.
- **Presupuesto inicial:** ~60 USD totales. Claude Pro (20 USD/mes) **no contratado**: se decidió esperar hasta que el cuello de botella sea la velocidad de desarrollo, no el acceso a clientes.

**Consecuencia crítica:** no puede debuggear código complejo. Por eso solo se construyen cosas cuyo fallo sea **raro, visible y reparable pidiéndole el error a la IA**.

---

## 2. El negocio

Agencia digital que ofrece presencia digital a comercios, profesionales y PyMEs, usando IA para producir más rápido y más barato que una agencia tradicional.

**Servicios previstos:** landing pages, sitios institucionales, tiendas online, catálogos, turnos/reservas, sitios autoadministrables, blogs/portfolios, rediseños, mantenimiento, SEO local.

**Objetivo real:** un negocio rentable y escalable, con **ingreso recurrente**, donde la IA sea una ventaja de costo interno — **no** el argumento de venta.

---

## 3. Decisiones cerradas

| Fecha | Decisión | Motivo |
|---|---|---|
| 26/11/2026 | La IA construye; el dueño dirige y verifica | No tiene nivel para mantener código propio |
| 26/11/2026 | **No** vender "agencia de IA" | El cliente compra resultados, no tecnología |
| 26/11/2026 | Priorizar **ingreso recurrente** (mantenimiento mensual) | Un modelo solo por proyecto obliga a empezar de cero cada mes |
| 26/11/2026 | **No** construir e-commerce propio | Tiendanube ya resuelve pagos, envíos y soporte local |
| 26/11/2026 | **No** construir sistemas a medida, backends, login ni pagos | Imposible de mantener sin equipo técnico |
| 26/11/2026 | **No** usar WordPress | Mantenimiento, seguridad y plugins = soporte 24/7 |
| 26/11/2026 | Prospección **manual** al inicio; automatizar recién con 5 clientes pagos | Automatizar antes de validar automatiza suposiciones |
| 26/11/2026 | Prohibido scraping de Google Maps / Instagram | Viola términos de uso; riesgo de bloqueo y reclamo |
| 26/11/2026 | QA basado en **tests determinísticos**, no en "un agente que revisa" | Dos LLM no son opiniones independientes; comparten sesgos |
| 26/11/2026 | Stack: Astro + Tailwind + Cloudflare Pages + GitHub | Estático = falla visible, hosting gratis, sin servidor |
| 26/11/2026 | Primer nicho: **barberías** (solo para el primer demo) | Es el más fácil de juzgar sin saber programar |
| 26/11/2026 | Dedicación full-time (~8 h/día) | Acorta las fases; exige disciplina comercial |
| 26/11/2026 | Marca: **Buen Puerto · Estudio Digital** | "Llegar a buen puerto" = llegar a buen resultado; resonancia local (ciudad río) |
| 26/11/2026 | Compra del dominio **diferida** (no bloquea la Fase 1) | Se puede construir y publicar en URL de Cloudflare Pages |

---

## 4. Decisiones pendientes

### 4.1 Nombre de marca — CERRADO

**Buen Puerto · Estudio Digital**

- Concepto: *"llegar a buen puerto"* = alcanzar un buen resultado. Resonancia local (Santa Fe, ciudad río y puerto).
- Tagline: **"Tu negocio, a buen puerto."**
- Descartados: Vidriera, Contraluz, Mostrador, Latido, Yunque, Trazo (registrado).
- **Siempre** usar el nombre completo con el descriptor. Nunca "Buen Puerto" solo.

**Colisión conocida:** `buenpuerto.com.ar` pertenece a una consultora de derecho marítimo activa en Buenos Aires. Convivencia aceptada (otra industria, otra ciudad, otra clase de INPI). Verificar INPI clase 42 antes de registrar la marca.

### 4.2 Dominio — pendiente, no bloqueante

Compra diferida por decisión del dueño. Cuando se compre:

- **Principal:** `buenpuerto.ar` (13 caracteres; libre al 26/11/2026).
- **Defensivo:** `buenpuertodigital.com.ar` (libre al 26/11/2026) → redirige al principal.
- Email: `hola@buenpuerto.ar`.
- Antes de pagar: nic.ar, Instagram (`@buenpuerto.ar` / `@buenpuerto.estudio`), INPI clase 42, y buscar "Buen Puerto" en Google Maps de Santa Fe (evitar colisión con un local homónimo).

### 4.3 Otras pendientes

- Precios finales en ARS (los USD de §7 son referencia).
- Definir si el hosting/dominio queda a nombre del cliente o de la agencia (recomendado: dominio del cliente, hosting gestionado por la agencia).
- Redacción del contrato modelo y de la propuesta comercial.

---

## 5. Principios de trabajo (cómo debe comportarse el agente)

1. **No dar la razón por defecto.** Cuestionar cuando algo no conviene, con argumentos.
2. **Explicar el porqué** de cada decisión técnica, en lenguaje simple.
3. **Priorizar gratis o barato** hasta que haya ingresos.
4. **Evitar complejidad innecesaria.** Cada pieza nueva es algo que hay que mantener.
5. **No construir agentes porque suenan bien.** Un agente solo se justifica si la tarea requiere juicio y la salida es texto o una elección.
6. **Considerar costo de tokens** en cada diseño.
7. **Considerar legalidad, privacidad y términos de uso** antes de proponer una automatización.
8. **Construir un negocio, no un proyecto tecnológico.** Si una tarea no acerca a un cliente pago, cuestionarla.
9. **Nunca afirmar que se hizo algo que no se hizo.** Si se creó un archivo, mostrar la ruta. Si falló, decirlo.

---

## 6. Diagnóstico comercial (acordado)

- La idea es viable, pero **el riesgo principal es comercial, no técnico**. La mayoría de estos proyectos muere porque nadie sale a vender.
- La ventaja competitiva no es la IA: es **velocidad + resultado medible + trato directo + recurrencia**.
- El mercado local está acostumbrado a pagar poco y hay competencia barata. **No competir por precio.**
- El negocio se mide por **MRR** (ingreso recurrente mensual), no por cantidad de proyectos ni seguidores.
- Meta realista año 1: 10-15 proyectos + 8-12 clientes con mantenimiento (≈240-360 USD/mes recurrentes al cierre).

---

## 7. Modelo de negocio y precios de referencia

| Plan | Incluye | Setup (USD) | Mensual (USD) |
|---|---|---|---|
| **Esencial** | Landing 1 página, WhatsApp, Google Business, hosting + dominio | 250-400 | 15-25 |
| **Negocio** | Sitio 5-7 secciones autoadministrable, SEO local, formularios/turnos | 500-900 | 30-45 |
| **Comercio** | Tiendanube configurado + diseño + catálogo + capacitación | 600-1.200 | 40-60 |
| **Add-ons** | Identidad visual, fotografía, contenido mensual, campañas, SEO | 100-400 c/u | — |

- Precios en USD como referencia; cobrar en ARS con actualización trimestral.
- **50% adelantado.** Hosting y dominio a nombre del cliente; gestión a cargo de la agencia.
- Contrato con alcance, entregables y **2 rondas de cambios** incluidas.
- Tiempo objetivo por landing con plantilla: 4-8 h (las primeras 3 veces, bastante más).

---

## 8. Nichos

| Nicho | Ticket | Urgencia | Veredicto |
|---|---|---|---|
| Consultorios (odontología, kinesiología, psicología) | Alto | Alta | Mejor nicho "de dinero" (fase 2) |
| Estudios profesionales (contadores, abogados) | Alto | Media | Muy rentable, poca competencia |
| Inmobiliarias | Alto | Alta | Buen ticket por lead |
| **Barberías / peluquerías** | Bajo | Media | **Demo #1** (fácil de juzgar, gran portfolio) |
| Gimnasios | Medio | Alta | Segundo nicho posible |
| Restaurantes | Bajo | Baja | Solo portfolio |

Regla: **2 nichos máximo** al inicio. Uno "de imagen" (barbería) y uno "de dinero" (consultorio).

---

## 9. Stack técnico

| Capa | Elección | Costo |
|---|---|---|
| Sitios | **Astro 5 + Tailwind CSS** (estático) | 0 |
| Contenido editable | **Decap CMS** (git-based) o **Sanity** free | 0 |
| Hosting | **Cloudflare Pages** | 0 |
| E-commerce | **Tiendanube** (AR) / Shopify (exterior) | Plan del cliente |
| Turnos v1 | Formulario + **Cal.com** embebido | 0 |
| Formularios | Formspree / Netlify Forms | 0 (free tier) |
| Herramientas internas | **Python** (FastAPI solo si hace falta) | 0 |
| Base de datos (futuro) | **Supabase** free | 0 |
| Versionado | **Git + GitHub** | 0 |
| Auditoría | **Lighthouse CI**, linkinator, axe-core, Playwright | 0 |
| Datos de negocios | **Google Places API** (fase 5) | free tier + consumo |

**Prohibido:** backend propio, autenticación, pagos propios, WordPress, frameworks de agentes (LangChain/CrewAI) al inicio.

---

## 10. Arquitectura del repositorio (planeada)

> Principio central: **un sitio = plantilla + configuración + contenido + assets.**
> **Los agentes escriben datos, no código.**

```
agencia/
├── brand/                  # identidad propia
├── packages/
│   ├── tokens/             # colores, tipografías, espaciados
│   ├── ui/                 # botón, card, nav, footer, inputs
│   └── sections/           # hero, servicios, precios, testimonios, FAQ, contacto, mapa
├── templates/
│   ├── barberia/           # primera
│   ├── consultorio/        # segunda
│   └── generico/
├── sites/                  # una carpeta por cliente o demo
│   └── demo-barberia-norte/
│       ├── site.config.ts  # marca, colores, contacto, secciones
│       ├── content/        # textos por sección
│       └── public/         # imágenes optimizadas
├── tools/                  # scripts Python internos
│   ├── prospect/
│   ├── audit/
│   └── qa/
└── docs/                   # este archivo y documentación
```

Reglas:
- Empezar con **2 plantillas**, no 6.
- Cada sitio lleva un `README.md`: qué es, cómo se deploya, dominio, servicios externos, quién paga qué.
- **No se entrega nada que no se pueda explicar en 2 minutos.**

---

## 11. QA y escalera de autonomía

### 11.1 Separación obligatoria

| Tipo | Qué verifica | Quién | Confianza |
|---|---|---|---|
| **Objetivo** | Build, links, performance, accesibilidad, consola, formularios | Herramientas determinísticas | Total |
| **Subjetivo** | Diseño, jerarquía, tono del copy, marca | LLM + ojo humano | Como consejo |

### 11.2 Pipeline mínimo (gratis, en GitHub Actions)

`npm run build` → `html-validate` → `linkinator` → **Lighthouse CI con umbrales** (falla el build si baja el score) → `axe-core` → Playwright (3 breakpoints + errores de consola) → grep de placeholders ("lorem", "TODO", "ejemplo@").

Si algo falla, **el deploy no sale**.

### 11.3 Escalera de autonomía

| Nivel | Estado | Requisito para subir |
|---|---|---|
| 0 | Agente propone, humano hace | — |
| 1 | Agente hace, humano revisa todo | Haberlo hecho a mano 5+ veces |
| 2 | Agente hace, humano revisa excepciones | Tests que atrapan fallos sin el humano |
| 3 | Agente hace, revisión semanal | Tasa de error medida y baja |
| 4 | Autónomo | Métricas de negocio |

> **La autonomía se gana con instrumentación, no con confianza.**

### 11.4 Checklist humano de entrega (12 puntos)

Mobile real · Lighthouse >85 perf / >90 SEO · links y botones · WhatsApp con mensaje correcto · sin placeholders ni errores de ortografía · imágenes sin deformar · formulario probado de verdad · title/description por página · favicon y Open Graph · sin scroll horizontal · Chrome/Safari/Edge · HTTPS y dominio sin `www` roto.

---

## 12. Prospección

**Fase inicial (manual):** 20-30 negocios/semana, investigados a mano. Contacto por llamada, visita y DM. Email solo como complemento.

**Fase automatizada (después de 5 clientes pagos):**

```
[1] Google Places API (nicho + zona)
[2] Auditoría técnica determinística (¿web? ¿HTTPS? ¿responsive? Lighthouse)
[3] Scoring con fórmula (dolor 35% · capacidad de pago 30% · encaje 20% · accesibilidad 15%)
[4] LLM: diagnóstico + servicio recomendado + borrador de mensaje
[5] Aprobación humana
[6] CRM
```

**Verdades incómodas:**
- Email frío: 1-3% de respuesta.
- WhatsApp masivo: riesgo de bloqueo.
- DM de Instagram y llamada: los que más convierten.
- Visita presencial: la que más convierte en Santa Fe.
- El sistema ahorra **investigación**, no contacto.

**Regla:** el sistema nunca envía nada sin aprobación humana.

---

## 13. Agentes vs. código

| Tarea | ¿Agente? | Realmente |
|---|---|---|
| Buscar negocios | ❌ | Script + Places API |
| Auditar web | ❌ | Lighthouse / PageSpeed |
| Puntuar prospectos | ⚠️ | Fórmula + LLM solo para justificar |
| Redactar diagnóstico/mensaje | ✅ | LLM con salida JSON |
| Elegir plantilla y generar config | ✅ | LLM con schema + validación |
| Desarrollar secciones nuevas | ❌ | Humano + IA como asistente |
| QA | ❌ | Tests determinísticos |
| Contenido de marketing | ✅ | LLM + edición humana |
| CRM y seguimientos | ❌ | Base de datos |
| Decidir a quién contactar | ❌ | **El dueño. Siempre.** |

---

## 14. Costos

| Ítem | Costo | Cuándo |
|---|---|---|
| Dominio | ~12 USD/año | Fase 1 |
| Cloudflare Pages | 0 | Siempre |
| GitHub | 0 | Siempre |
| API DeepSeek | 2-5 USD/mes | Fase 3+ |
| Claude Pro | 20 USD/mes | Opcional, postergado |
| Google Places API | free tier + consumo | Fase 5 |

**No gastar en APIs hasta que haya código que las use.**

---

## 15. Hoja de ruta (con ~8 h/día)

| Fase | Duración | Entregable | Gate para avanzar |
|---|---|---|---|
| **0 — Decisiones** | 1-2 días | Nombre, nichos, precios, stack | Documento cerrado |
| **1 — Demo barbería + QA** | 1 semana | Sitio online + pipeline de tests + dominio | Publicar un sitio nuevo en <1 día |
| **2 — Segundo demo + web propia** | 1 semana | Demo consultorio + sitio de la agencia | 3 piezas de portfolio online |
| **3 — Primeros clientes** | 3-4 semanas | 3-5 clientes pagos | 3 clientes + 1 mantenimiento cobrado |
| **4 — Industrializar** | 3-4 semanas | Plantillas mejoradas + auditoría en Python | 40% menos tiempo por sitio |
| **5 — Prospección semiautomática** | 4 semanas | Places API + scoring + briefs | 60 prospectos/mes con 3 h |
| **6 — Agentes y SaaS** | 3-6 meses | Generación de contenido, QA, turnos SaaS | Demanda paga comprobada |

**Regla de oro:** cada fase se financia con la anterior. No se avanza sin ingresos o aprendizaje validado.

**Regla de tiempo:** desde la semana 3, **máximo 50% del tiempo construyendo**. El resto, hablando con negocios.

---

## 16. Riesgos

| Riesgo | Mitigación |
|---|---|
| No conseguir clientes | Medir contactos/semana, no horas de código |
| Competir por precio | Vender resultado + recurrencia |
| Cliente no paga | 50% adelantado, contrato, hosting gestionado |
| Scope creep | 2 rondas de cambios, alcance escrito |
| Dependencia de un proveedor de IA | Capa fina intercambiable, documentación |
| "Se ve hecho con IA" | Plantillas propias, fotos reales, revisión humana |
| Código que no se entiende | Plantillas propias + README + regla de los 2 minutos |
| Burnout (8 h/día solo) | Bloque comercial diario, días sin código |

---

## 17. Reglas legales y éticas

- ❌ Scraping de Google Maps / Instagram. ✅ Google Places API.
- ❌ Fotos del negocio bajadas de Google/Instagram. ✅ Unsplash/Pexels con licencia o fotos propias.
- ❌ Publicar un demo con identidad real sin permiso. ✅ Marca ficticia, o demo real con `noindex` + aviso "propuesta conceptual no oficial".
- 📋 Ley 25.326 (y su reforma): registrar origen de los datos, permitir baja, no vender datos.
- 📋 Salud: no prometer resultados; respetar códigos de ética.
- 📋 SEO: nunca garantizar posiciones.
- 📋 Monotributo y facturación desde el primer ingreso.

---

## 18. Glosario mínimo

- **MRR:** ingreso recurrente mensual.
- **Lighthouse:** herramienta de Google que mide performance, accesibilidad y SEO.
- **Estático:** sitio sin servidor ni base de datos; solo archivos. Falla poco y se ve al instante.
- **Design tokens:** variables de color, tipografía y espaciado reutilizables.
- **Preview deploy:** URL temporal generada en cada cambio, para revisar antes de publicar.
- **Pipeline / CI:** conjunto de chequeos automáticos que corren en cada cambio.
- **LLM:** modelo de lenguaje (DeepSeek, Claude, GPT).
- **Structured output:** respuesta del modelo en JSON con un formato fijo y validable.

---

## 19. Estado actual

- **Fase:** 0 cerrada. Fase 1 por comenzar. Nada de código escrito.
- **Marca decidida:** Buen Puerto · Estudio Digital.
- **Bloqueantes:** ninguno. El dominio se compra más adelante.
- **Siguiente paso:** el agente nuevo lee este documento, confirma que entendió, y presenta el plan de la Fase 1 (§20) para aprobación. **No escribe código hasta recibir OK.**

---

## 20. Plan detallado — Fase 1 (demo barbería + QA)

**Objetivo real:** dominar el flujo completo *crear → verificar → publicar* con un solo demo. No es tener "un demo lindo": es poder repetir el proceso sin ayuda.

**Regla de arranque:** el agente presenta este plan, confirma dudas y **espera OK** antes de crear archivos.

### 20.1 Entregables

1. Repo monorepo con la estructura de §10 (aunque al inicio solo existan `templates/barberia`, `packages/` y `docs/`).
2. Astro 5 + Tailwind 4 funcionando, con design tokens base (color, tipografía, espaciado).
3. Plantilla `barberia`, mobile-first, con secciones: hero, servicios + precios, equipo, galería, testimonios, horarios + ubicación, CTA de turnos, FAQ, footer.
4. **Marca ficticia** para el demo (nunca un negocio real de Santa Fe), con identidad coherente: nombre, paleta, tipografía, fotos con licencia.
5. Pipeline de QA en GitHub Actions.
6. Deploy en Cloudflare Pages (URL `*.pages.dev`).
7. `README.md` del proyecto: qué es, cómo se corre, cómo se deploya, qué servicios externos usa.

### 20.2 Pipeline de QA (criterios automáticos)

| Chequeo | Herramienta | Umbral |
|---|---|---|
| Build | `astro build` | 0 errores |
| HTML válido | `html-validate` | 0 errores |
| Links | `linkinator` | 0 rotos |
| Lighthouse móvil | `@lhci/cli` | perf ≥85 · a11y ≥90 · best practices ≥90 · SEO ≥90 |
| Accesibilidad | `axe-core` | 0 críticos |
| Consola del navegador | Playwright | 0 errores |
| Responsive | Playwright 360 / 768 / 1440 px | sin scroll horizontal |
| Placeholders | grep | 0 ("lorem", "TODO", "ejemplo@") |

**Si algo falla, el deploy no sale.** El agente nunca "arregla" bajando un umbral: arregla la causa.

### 20.3 Checklist humano (además del automático)

Los 12 puntos de §11.4. El dueño revisa diseño, textos, mobile real y que el WhatsApp abra con el mensaje correcto.

### 20.4 Orden de trabajo

1. Repo + Astro + Tailwind + **deploy vacío publicado**. Validar el camino completo antes de diseñar.
2. Tokens + componentes base (botón, card, nav, footer).
3. Secciones de la plantilla, una por una.
4. Contenido e imágenes de la marca ficticia.
5. Pipeline de QA.
6. Iterar hasta verde.
7. Publicar, escribir el README y **registrar el tiempo total** (insumo para precios).

### 20.5 Fuera de alcance (no hacer todavía)

- CMS, turnos reales, tienda, blog, multi-idioma, formularios conectados.
- Segunda plantilla.
- Cualquier automatización con LLM.

### 20.6 Criterio de cierre de la Fase 1

- URL pública funcionando.
- CI en verde y bloqueando deploys fallidos.
- Checklist humano completo.
- Tiempo total registrado.
- El dueño puede explicar en 2 minutos cómo se crea, verifica y publica un sitio.
