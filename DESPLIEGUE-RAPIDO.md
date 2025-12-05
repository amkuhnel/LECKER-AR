# 🚀 Despliegue Rápido - Lecker AR

## Método Más Rápido: Vercel (5 minutos)

### Paso 1: Subir a GitHub (2 minutos)

**Si no tienes Git instalado, usa GitHub Desktop:**

1. Descarga: https://desktop.github.com
2. Instala y abre GitHub Desktop
3. File → Add Local Repository
4. Selecciona: `C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp`
5. Click "Publish repository"
6. Elige nombre: `lecker-ar` (o el que prefieras)
7. Click "Publish"

### Paso 2: Desplegar en Vercel (3 minutos)

1. Ve a: https://vercel.com
2. Click "Sign Up" → "Continue with GitHub"
3. Autoriza Vercel
4. Click "Add New Project"
5. Selecciona tu repositorio `lecker-ar`
6. Click "Deploy"
7. Espera 2-3 minutos
8. ¡Listo! Tu app está en: `https://lecker-ar.vercel.app` (o similar)

---

## ✅ Verificar que Funciona

Antes de desplegar, prueba localmente:

```bash
cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"
npm run build
```

Si no hay errores, está listo para desplegar.

---

## 🔄 Actualizar la App

Cada vez que hagas cambios:

1. En GitHub Desktop: Click "Commit to main" → "Push origin"
2. Vercel actualizará automáticamente en 1-2 minutos

---

## 📱 Compartir la App

Una vez desplegada, comparte la URL:
- Ejemplo: `https://lecker-ar.vercel.app`
- Funciona en móviles y escritorio
- HTTPS automático (seguro)

---

## 💡 Tips

- **Gratis:** Vercel es gratis para proyectos personales
- **Automático:** Cada push a GitHub actualiza la app
- **Rápido:** La app carga muy rápido
- **Móvil:** Funciona perfecto en celulares

---

## ❓ Problemas Comunes

**Error en el build:**
- Revisa que `npm run build` funcione localmente
- Verifica que no haya errores de TypeScript

**No se actualiza:**
- Espera 1-2 minutos después del push
- Revisa el dashboard de Vercel para ver el estado

**Página en blanco:**
- Revisa la consola del navegador (F12)
- Verifica que el build fue exitoso en Vercel



