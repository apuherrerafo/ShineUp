# Visual QA y capturas

## 1. Capturas tipo Playwright (screenshots)

Para **visualizar la web** en distintos viewports y guardar screenshots:

1. Instala dependencias (una vez): `npm install`
2. Arranca el servidor: `npm run dev`
3. En otra terminal: `npm run visual-capture`

Se generan capturas en `./visual-captures/`:
- `home-mobile-viewport.png` / `home-mobile-full.png`
- `home-tablet-viewport.png` / `home-tablet-full.png`
- `home-desktop-viewport.png` / `home-desktop-full.png`

Opcional: `BASE_URL=http://localhost:3001 npm run visual-capture` si el dev corre en otro puerto.

## 2. Auditoría visual con el agente (Cursor)

Para una **auditoría automática de UI** (solapamientos, overflow, espaciado, contenedores):

En Cursor, usa el **Visual QA Auditor** con un prompt como:

```
Read agents/visual-qa-auditor.md. Audita todos los componentes de la homepage:
Hero, BookingWidget, ServicesSection, WhyShineUP, HowItWorks, TrustSection,
AreasWeServe, TestimonialsSection, FinalCTA, Navbar, Footer.
Para cada uno: ejecuta los 6 self-checks (Overflow, Mobile, Grid, Spacing, Color, Interaction),
lista los problemas y aplica las correcciones.
```

O lanza el subagente **visual-qa-auditor** (si está configurado en tu MCP/Agents) para que revise la web como un auditor visual.
