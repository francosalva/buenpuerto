# Plantilla · Barbería

Componentes de la demo `sites/demo-barberia-norte`. Se importan con el alias `@template/*`,
que apunta a `templates/barberia/src`.

```astro
import Button from '@template/components/Button.astro';
```

No es un paquete npm: es una carpeta compartida por alias. Si en Fase 3 aparece una segunda
plantilla, se duplica esta carpeta y se cambia el alias del sitio.

## Componentes

| Componente | Props | Para qué |
|---|---|---|
| `Container` | `size: narrow \| default \| wide`, `class` | Ancho máximo y padding lateral. Todo bloque va adentro |
| `Section` | `id`, `tone: paper \| sand \| ink \| pine`, `spacing: tight \| normal \| loose`, `class` | Franja vertical con fondo y aire |
| `Button` | `href`, `variant: primary \| secondary \| ghost`, `tone: light \| dark`, `size: md \| lg`, `type`, `external`, `class` | CTA. Con `href` renderiza `<a>`, sin `href` renderiza `<button>` |
| `Card` | `tone: paper \| sand \| ink`, `class` | Bloque con borde para servicios, equipo, precios |
| `Nav` | `brand`, `links[]`, `cta?` | Cabecera fija. En móvil el menú es un `<details>`, sin JavaScript |
| `Footer` | `brand`, `tagline`, `columns[]`, `legal`, `note?` | Pie con columnas y aviso de demostración |

## Reglas que no se negocian

1. **`tone` decide los colores.** Un botón secundario o fantasma sobre fondo oscuro necesita
   `tone="dark"`. Si no, el texto queda ilegible.
2. **El anillo de foco va afuera del control**, sobre el fondo de la sección. Por eso `Button`
   elige `outline-brass-deep` en claro y `outline-brass` en oscuro. WCAG 1.4.11 exige 3:1.
3. **Bordes de controles con opacidad alta** (`border-ink/60`, `border-paper/55`). Un borde
   tenue no cumple el 3:1 de 1.4.11 y además desaparece en pantallas malas.
4. **Texto chico nunca en `brass`.** Usar `brass-deep`: el brass puro no llega a 4.5:1 sobre
   paper ni sobre sand. `npm run contrast` falla el deploy si alguien lo cambia.
5. **Sin JavaScript.** El menú móvil usa `<details>`, que funciona sin hidratación.
6. **Espaciado:** escala nativa de Tailwind. No se inventan valores sueltos.

## Verificación

`npm run ship` corre contraste + build + QA (HTML válido, enlaces y anclas, placeholders) y
solo entonces publica. La home real es el catálogo de componentes: si un componente cambia,
se verifica ahí mismo.
