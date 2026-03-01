# ShineUP

Sitio web de servicios de limpieza en Columbus, OH (Next.js 16, React 19, Tailwind v4, shadcn/ui, Carbon para el header).

## Arrancar

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando | Uso |
|--------|-----|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run visual-capture` | Capturas de la homepage (requiere `npm run dev` y Playwright) |

## Auditoría del repo

Para que **Claude (u otro auditor)** revise el proyecto y genere un informe o prompt de corrección:

1. Lee **[AUDIT_BRIEF.md](./AUDIT_BRIEF.md)** — describe el stack, la estructura, los problemas conocidos (p. ej. layout a 1024px) y las tareas sugeridas para el auditor.
2. Ejecuta la app, revisa sobre todo el viewport a **1024px** y el uso de **Carbon** en el layout.
3. Genera un informe y/o un **prompt listo para Cursor** para corregir layout y UI.

## Estructura principal

- **Layout**: `src/app/layout.tsx` (Carbon + globals, Navbar, main, Footer).
- **Estilos globales**: `src/app/globals.css` (variables, utilidades, overrides Carbon).
- **Home**: `src/app/page.tsx` y secciones en `src/components/sections/`.
- **Navbar**: `src/components/layout/Navbar.tsx` (Carbon). **Footer**: Tailwind en `src/components/layout/Footer.tsx`.

Design system y reglas: `agents/design-system.md`, `.cursorrules`.
