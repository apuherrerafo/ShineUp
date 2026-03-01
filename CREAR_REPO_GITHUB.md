# Crear repositorio de GitHub para ShineUp

## Opción 1: Crear el repo en la web (rápido)

1. **Abre:** https://github.com/new  
2. **Repository name:** `ShineUp` (o el nombre que prefieras, ej. `shineup-cleaning`)  
3. **Descripción (opcional):** "Sitio web de ShineUp - servicios de limpieza en Columbus, OH"  
4. **Visibilidad:** Public o Private, a tu elección  
5. **No marques** "Add a README", "Add .gitignore" ni "Choose a license" (ya tienes todo en el proyecto).  
6. Clic en **Create repository**.

7. **En tu PC**, en la carpeta del proyecto, ejecuta (sustituye `TU_USUARIO` por tu usuario de GitHub):

```powershell
cd c:\ShineUp
git remote add origin https://github.com/TU_USUARIO/ShineUp.git
git branch -M main
git add .
git commit -m "Initial commit: ShineUp website"
git push -u origin main
```

Si GitHub te pide autenticación, usa un **Personal Access Token** como contraseña (no tu contraseña de GitHub).  
Crear token: https://github.com/settings/tokens → Generate new token (classic) → marcar `repo`.

---

## Opción 2: Usar GitHub CLI (para más adelante)

1. Instala GitHub CLI: https://cli.github.com/ o con winget:
   ```powershell
   winget install GitHub.cli
   ```
2. Cierra y abre la terminal, luego:
   ```powershell
   gh auth login
   ```
3. Crea el repo y sube el código:
   ```powershell
   cd c:\ShineUp
   gh repo create ShineUp --private --source=. --remote=origin --push
   ```
   (Quita `--private` si quieres el repo público.)

---

Cuando tengas el repo creado y la URL (ej. `https://github.com/TU_USUARIO/ShineUp`), si quieres que te guíe con el primer `git push` o con el token, dímelo.
