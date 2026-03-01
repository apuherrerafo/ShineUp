# Deploy ShineUP a Vercel

## Opción 1: Desde la terminal (recomendado)

1. **Iniciar sesión en Vercel** (solo la primera vez):
   ```bash
   npx vercel login
   ```
   Se abrirá el navegador para que inicies sesión o te registres.

2. **Desplegar** (preview):
   ```bash
   npx vercel
   ```
   O para **producción** directamente:
   ```bash
   npx vercel --prod
   ```

3. La CLI te dará una URL (ej. `https://shineup-xxx.vercel.app`). Esa es tu página en mobile y desktop.

---

## Opción 2: Desde el dashboard de Vercel

1. Entra en [vercel.com](https://vercel.com) e inicia sesión.
2. **Add New** → **Project**.
3. **Import** tu repo de Git (GitHub/GitLab/Bitbucket). Si no está subido, primero haz `git push` de `c:\ShineUp`.
4. Vercel detecta Next.js automáticamente. Click **Deploy**.
5. Cuando termine, tendrás una URL pública (ej. `https://tu-proyecto.vercel.app`).

---

## Notas

- El **build** ya se probó localmente (`npm run build`) y termina correctamente.
- El **vídeo** del hero (`/videos/shineup-ar-hero.mp4`) está en `public/` y se desplegará con el proyecto.
- Para ver en **mobile**: abre la URL en el móvil o usa las DevTools del navegador (modo responsive).
