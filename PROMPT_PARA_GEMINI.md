# Prompt para Gemini — Contexto del proyecto ShineUP

Copia y pega el siguiente bloque cuando hables con Gemini. Así tendrá contexto claro del sitio para ayudarte después a redactar un prompt para Stitch (o para otras tareas de diseño/código).

---

## Bloque de contexto (copiar desde aquí)

```
Eres mi asistente para redactar prompts de diseño y contenido. Necesito que conozcas mi proyecto web para poder ayudarme luego a crear un prompt para Stitch (y otras herramientas).

---

**Qué es ShineUP**
- Marca de servicios de limpieza profesional en Columbus, Ohio (EE.UU.).
- Público: propietarios de Airbnb, inquilinos que se mudan, familias que quieren limpieza residencial, empresas/contratistas que necesitan limpieza post-obra.
- Propuesta de valor: reserva en menos de un minuto, mismo día disponible, equipo de confianza, licenciado y asegurado, valoración 5 estrellas.

**Servicios que ofrece**
1. Airbnb Turnover — limpieza entre huéspedes, ropa de cama, reposición.
2. Residential Cleaning — mantenimiento semanal o quincenal.
3. Deep Cleaning — limpieza a fondo puntual o estacional.
4. Move In / Move Out — para recuperar depósito o estrenar vivienda.
5. Post-Construction — limpieza después de obras.

Zonas que menciona la web: Short North, German Village, Dublin, Westerville, Clintonville (Columbus, OH).

---

**Stack técnico**
- Next.js (App Router), React, TypeScript.
- Tailwind CSS + shadcn/ui (componentes: Button, Card, Dialog, Sheet, Input, Select, Calendar, etc.).
- Fuente: Plus Jakarta Sans (variable --font-jakarta).
- Animaciones: librería propia (FadeIn, FadeInMount, StaggerFadeIn, StaggerSlideUp) para entradas suaves.

---

**Sistema de diseño (estilo “Web 3.0”)**
- Paleta: primary = azul navy (oklch), secondary/accent = teal/aguamarina. Fondos claros por defecto, con soporte dark.
- Efectos: glassmorphism (backdrop-blur, fondos semitransparentes), bordes suaves, sombras con “glow” en primary y secondary.
- Clases de utilidad en globals.css: .glass-panel (paneles tipo cristal), .card-shineup (cards con glass y hover con glow), .btn-shineup (botón principal con sombra y hover con glow).
- Radios: --radius-2xl (1.25rem), --radius-3xl (1.75rem); botones y cards usan rounded-2xl.
- Fondos: gradientes radiales tipo “mesh” en el Hero; secciones con gradientes suaves (from-muted/40 to-muted/20); orbes de color difuminados (primary/secondary) para profundidad.

---

**Estructura del sitio**

- Home (/) — Secciones en orden:
  1. Hero: mensaje “Book your clean in under a minute”, widget de reserva (servicio, fecha, “Check availability”), badges (Licensed & Insured, 5-Star Rated, Same-Day Available), CTA “See all services”.
  2. ServicesSection: grid de 4 servicios (Airbnb, Residential, Deep, Move In/Out) con imagen, título, descripción y “Learn more”; botón “View Post-Construction Services”.
  3. WhyShineUP: por qué elegir ShineUP (ventajas).
  4. HowItWorks: pasos del proceso (ej. elegir servicio, reservar, limpieza).
  5. TrustSection: confianza (testimonios o garantías) y CTA.
  6. AreasWeServe: áreas/barrios de Columbus.
  7. TestimonialsSection: reseñas de clientes.
  8. FinalCTA: último llamado a la acción (reservar o contactar).

- Páginas principales: /about, /booking, /contact, /faq, /pricing.
- Hub de servicios: /services (listado de los 5 servicios con enlaces).
- Páginas por servicio: /services/airbnb-turnover-cleaning, /services/residential-cleaning, /services/deep-cleaning, /services/move-in-move-out-cleaning, /services/post-construction-cleaning; subruta: /services/airbnb-turnover-cleaning/short-north.

Layout global: Navbar (logo ShineUP, enlaces a Services, Pricing, About, Contact, “Book Now”) + contenido + Footer (enlaces a servicios, About, Contact, FAQ, Pricing; áreas; redes; teléfono/email).

---

**Componentes clave**
- Navbar: header con blur (backdrop-blur-xl), logo con icono tipo estrella, menú desktop + sheet móvil.
- Footer: fondo navy (section-navy), columnas Services / Company / Areas, logo y frase “Professional cleaning services in Columbus, OH. Licensed & Insured.”
- BookingWidget: formulario en .glass-panel (servicio, fecha, CTA “Check availability”).
- CTABanner: reutilizable en páginas interiores para “Book now” o “Get a quote”.
- Breadcrumbs: en páginas de servicios.

---

**Tono y estilo de contenido**
- Profesional pero cercano; mensajes cortos y claros.
- Enfoque en rapidez (“under a minute”, “same-day”), confianza (“licensed & insured”, “5-star”) y especialización por tipo de necesidad (Airbnb, mudanza, post-obra, etc.).
- Todo en inglés (mercado Columbus, OH).
```

---

## Cómo usarlo

1. Pega el bloque anterior en un chat con **Gemini** cuando empieces a pedirle ayuda.
2. Luego puedes decirle, por ejemplo: *“Con este contexto, ayúdame a redactar un prompt para Stitch que describa [página o componente concreto] para que genere [diseño/código/copy] coherente con ShineUP.”*
3. Gemini tendrá claro: negocio, stack, diseño Web 3.0, estructura del sitio y componentes, para que el prompt para Stitch sea preciso y alineado con tu proyecto.

Si añades nuevas páginas o cambias el diseño, actualiza este documento y el bloque que copias a Gemini.
