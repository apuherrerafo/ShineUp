# ShineUP Design System v1.0

**La única fuente de verdad visual** — Para Cursor, agentes y decisiones de UI.

- **Stack:** shadcn/ui (primitivos) + ShineUP tokens (capa visual). Sin Carbon, Material ni design systems externos.
- **Referencia:** CleanWhale.us (claro, profesional) + calidez local Columbus.

## Colores

| Rol        | Token     | Uso                          |
|-----------|-----------|------------------------------|
| **Primary**   | Teal #2EC4B6 | CTAs, links, acentos (logo)   |
| **Secondary** | Navy #1E3A5F | Headings, secciones oscuras, header/footer |
| **Muted**     | Teal 30% 97% | Fondos sutiles               |
| **Accent**    | Teal 60% 97% | Hover, fondos alternados     |

**No usar:** gold, yellow, purple (.web3-*), gradientes agresivos, glass-morphism fuerte.

## Tipografía

- **Font:** Plus Jakarta Sans (ya en layout).
- **Headings:** navy-700/800 (o white en secciones navy).
- **Body:** navy-700. Máximo 2 weights por componente.

## Contenedores

- `.shineup-container` — `max-w-7xl mx-auto px-4 lg:px-8`
- `.shineup-section` — `py-12 lg:py-20`
- `.shineup-section-lg` — `py-16 lg:py-28`

## Secciones

- **White** (default): servicios, FAQ.
- **Teal wash** (`.section-teal-wash`): How It Works, Areas.
- **Navy** (`.section-navy`): Why ShineUP, CTA final, Footer.

## Componentes

- **Botones:** `.btn-primary` (teal), `.btn-secondary` (navy), `.btn-outline`, `.btn-ghost`. Mobile: `w-full`, desktop: `lg:w-auto`. Altura mínima 44px.
- **Cards:** `.card-shineup`, `.card-shineup-content`. Borde navy-100, rounded-xl, shadow-sm → shadow-md en hover.
- **Pills:** `.pill-shineup`, `.pill-navy`, `.pill-solid`. Siempre `whitespace-nowrap`.
- **Inputs:** `.input-shineup`, `.label-shineup`, `.input-shineup-error`.

## Sombras y radius

- Sombras: sm (reposo), md (hover), lg (modales). Nunca shadow-2xl.
- Radius: rounded-lg (botones, inputs), rounded-xl (cards), rounded-full (pills, avatares).

## Responsive

- Base = móvil (420px). `lg:` = desktop (1024px). `md:` solo si el layout lo requiere.

---

Documento completo en el prompt del usuario (ShineUP Design System v1.0). Este archivo es el resumen para el repo.
