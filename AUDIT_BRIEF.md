# ShineUP — Brief para auditoría (Claude / Cursor)

Este documento sirve para que un auditor (p. ej. Claude) revise el repo, identifique problemas de UI/UX y layout, y genere un informe o prompt para corregirlos en Cursor.

**Actualización (post-audit):** Carbon Design System fue **eliminado por completo**. El Navbar se reconstruyó con Tailwind + shadcn Sheet. El layout ya no depende de estilos globales de Carbon.

---

## 1. Qué es el proyecto

- **ShineUP**: sitio web de servicios de limpieza en Columbus, OH (Airbnb turnover, residencial, deep cleaning, etc.).
- **Objetivo**: homepage con hero + booking widget, secciones de servicios, confianza, áreas, testimonios y CTA; diseño profesional y responsive.

---

## 2. Stack técnico

| Capa | Tecnología |
|------|------------|
| Framework | Next.js 16 (App Router), React 19 |
| Estilos | Tailwind CSS v4, `globals.css` con variables y clases propias |
| Componentes UI | shadcn/ui (New York). Navbar: Tailwind + shadcn Sheet (sin Carbon). |
| Fuente | Plus Jakarta Sans (next/font) |
| Iconos | Lucide React |
| Animaciones | Motion (Framer Motion) |

**Importante**: Carbon fue eliminado. Solo se usa Tailwind + shadcn + `globals.css` (variables y utilidades ShineUP).

---

## 3. Estructura relevante del repo

```
src/
├── app/
│   ├── layout.tsx          # Root layout: Carbon + globals, Navbar, main, Footer
│   ├── globals.css         # Variables :root, @theme, .glass-panel, .section-navy, overrides Carbon
│   ├── page.tsx            # Home: Hero, ServicesSection, WhyShineUP, HowItWorks, TrustSection, AreasWeServe, TestimonialsSection, FinalCTA
│   └── ...
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Carbon HeaderContainer + Header + SideNav
│   │   └── Footer.tsx      # Footer con Tailwind (section-navy)
│   └── sections/
│       ├── Hero.tsx        # Hero con booking widget, pills, título, trust row, columna video/testimonial
│       ├── BookingWidget.tsx
│       ├── ServicesSection.tsx
│       ├── WhyShineUP.tsx
│       ├── HowItWorks.tsx
│       ├── TrustSection.tsx
│       ├── AreasWeServe.tsx
│       ├── TestimonialsSection.tsx
│       └── FinalCTA.tsx
└── lib/
    └── motion.tsx          # FadeIn, StaggerSlideUp, etc.
```

- **Design system**: `agents/design-system.md` y `.cursorrules` definen tokens (navy, teal), contenedor `max-w-7xl`, secciones `py-20 lg:py-28`, etc.

---

## 4. Problemas conocidos (para verificar y ampliar)

1. **Layout a 1024px** — RESUELTO: Carbon eliminado; contenido centrado con `max-w-7xl mx-auto`.

2. **Posible influencia de Carbon**  
   - Carbon se usa solo para el Navbar. No se usa el “shell” completo, pero sus estilos globales pueden estar afectando `body`, `main` o contenedores (márgenes, padding, anchos).  
   - En `globals.css` hay overrides para `.cds--header` y para `main` (margin/padding 0). Revisar si hay más clases de Carbon aplicadas al layout.

3. **Consistencia de UI**  
   - Todo el sitio usa Tailwind + shadcn.  
   - Variables y clases propias: `--primary`, `--teal-accent`, `--web3-purple`, `.glass-panel`, `.section-navy`, `.card-shineup`, `.btn-shineup`. Comprobar que se aplican bien en todos los breakpoints.

4. **Responsive**  
   - Diseño pensado para móvil primero y luego `lg` (1024px). Revisar 768px (`md`) y 1024px en Hero (grid 12 columnas, 7+5), widgets y secciones.

---

## 5. Tareas sugeridas para el auditor

1. **Revisar layout a 1024px**  
   - Abrir la app en viewport 1024px.  
   - Comprobar si el contenido está centrado o desplazado a la izquierda.  
   - Inspeccionar en DevTools qué elemento tiene `margin`, `padding` o `max-width` que rompa el centrado (p. ej. contenedor principal, `main`, wrapper de Carbon).

2. **Revisar impacto de Carbon**  
   - Buscar en el código y en DevTools clases `cds--*` que afecten a `body`, `main` o al contenedor que envuelve el contenido.  
   - Proponer overrides concretos o cambios (por ejemplo limitar Carbon solo al header o sustituir el Navbar por uno sin Carbon).

3. **Revisar estructura de contenedores**  
   - Todas las secciones deberían tener un contenedor con `max-w-7xl` centrado y el mismo padding horizontal (`px-4 sm:px-6 lg:px-8`).  
   - Comprobar que no falte `w-full` en secciones o en el contenedor interno y que no haya elementos con ancho fijo que rompan el layout a 1024px.

4. **Generar salida para Cursor**  
   - Resumir hallazgos en una lista de problemas (archivo, componente, viewport).  
   - Redactar un **prompt claro** para Cursor (o para este repo) con: “Objetivo: que a 1024px el contenido quede centrado y sin desplazamiento a la izquierda. Cambios sugeridos: …” (o los que el auditor considere).

---

## 6. Cómo ejecutar el proyecto

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000). Para capturas de pantalla automatizadas (opcional): `npm run visual-capture` (requiere `npm run dev` en otra terminal y Playwright instalado).

---

## 7. Salida esperada del auditor

- **Informe breve** con: problemas encontrados, causa probable (Carbon, contenedores, etc.) y archivos implicados.  
- **Prompt listo para pegar en Cursor** que permita a otro agente (o a ti) aplicar las correcciones de layout/UI sin tener que re-auditar desde cero.

Si el auditor prefiere, puede limitarse a generar solo el prompt de corrección basado en este brief y en lo que vea en el código y en la UI.
