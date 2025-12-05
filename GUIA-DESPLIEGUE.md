# Guía para Desplegar Lecker AR en Internet

## Opción 1: Vercel (Recomendada - Más Fácil) ⭐

Vercel es la plataforma creada por los desarrolladores de Next.js. Es la opción más fácil y recomendada.

### Ventajas:
- ✅ **100% Gratis** para proyectos personales
- ✅ Despliegue automático desde GitHub
- ✅ SSL automático (HTTPS)
- ✅ Dominio personalizado gratis
- ✅ Optimizado para Next.js
- ✅ Actualizaciones automáticas

### Pasos para Desplegar:

#### 1. Crear cuenta en GitHub (si no tienes)

1. Ve a https://github.com
2. Crea una cuenta gratuita
3. Verifica tu email

#### 2. Subir el código a GitHub

**Opción A: Usando GitHub Desktop (Más Fácil)**

1. Descarga GitHub Desktop: https://desktop.github.com
2. Instálalo y abre la aplicación
3. File → Add Local Repository
4. Selecciona la carpeta: `C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp`
5. Click en "Publish repository"
6. Marca "Keep this code private" si quieres que sea privado
7. Click en "Publish repository"

**Opción B: Usando Git desde la terminal**

```bash
cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"

# Inicializar repositorio (solo la primera vez)
git init

# Agregar todos los archivos
git add .

# Hacer commit
git commit -m "Initial commit - Lecker AR MVP"

# Crear repositorio en GitHub (ve a github.com y crea uno nuevo)
# Luego conecta:
git remote add origin https://github.com/TU_USUARIO/lecker-ar.git
git branch -M main
git push -u origin main
```

#### 3. Crear cuenta en Vercel

1. Ve a https://vercel.com
2. Click en "Sign Up"
3. Selecciona "Continue with GitHub"
4. Autoriza Vercel para acceder a tu GitHub

#### 4. Desplegar el Proyecto

1. En Vercel, click en "Add New Project"
2. Selecciona tu repositorio `lecker-ar`
3. Vercel detectará automáticamente que es Next.js
4. **IMPORTANTE:** En "Root Directory", asegúrate que esté vacío o sea `./`
5. Click en "Deploy"
6. Espera 2-3 minutos mientras se despliega
7. ¡Listo! Tu app estará en: `https://tu-proyecto.vercel.app`

#### 5. Configurar Dominio Personalizado (Opcional)

1. En tu proyecto de Vercel, ve a "Settings" → "Domains"
2. Agrega tu dominio (ej: `lecker-ar.com`)
3. Sigue las instrucciones para configurar DNS

---

## Opción 2: Netlify

Similar a Vercel, también muy fácil.

### Pasos:

1. Ve a https://netlify.com
2. Crea cuenta con GitHub
3. Click en "New site from Git"
4. Selecciona tu repositorio
5. Configuración:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy site"

---

## Opción 3: Railway

Buena opción si necesitas más control.

### Pasos:

1. Ve a https://railway.app
2. Crea cuenta con GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Selecciona tu repositorio
5. Railway detectará automáticamente Next.js
6. Click "Deploy"

---

## Opción 4: Render

Otra alternativa gratuita.

### Pasos:

1. Ve a https://render.com
2. Crea cuenta con GitHub
3. Click "New" → "Web Service"
4. Conecta tu repositorio
5. Configuración:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
6. Click "Create Web Service"

---

## Configuración Necesaria para Producción

### 1. Variables de Entorno (si las necesitas)

En Vercel/Netlify, ve a Settings → Environment Variables y agrega:
- `NODE_ENV=production`

### 2. Verificar que el Build Funciona Localmente

Antes de desplegar, prueba que el build funciona:

```bash
cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"
npm run build
```

Si hay errores, corrígelos antes de desplegar.

### 3. Archivo .gitignore

Asegúrate de que `.gitignore` incluya:
```
node_modules
.next
.env.local
```

---

## Recomendación Final

**Para este MVP, usa Vercel** porque:
- Es la opción más fácil
- Está optimizada para Next.js
- Es completamente gratis
- Tiene el mejor rendimiento
- Actualizaciones automáticas desde GitHub

---

## Despliegue Rápido (Resumen)

1. ✅ Sube código a GitHub
2. ✅ Crea cuenta en Vercel
3. ✅ Conecta GitHub con Vercel
4. ✅ Click "Deploy"
5. ✅ ¡Tu app está online!

**URL resultante:** `https://tu-proyecto.vercel.app`

---

## Actualizar la Aplicación

Cada vez que hagas cambios:

1. Haz commit y push a GitHub:
   ```bash
   git add .
   git commit -m "Descripción de cambios"
   git push
   ```

2. Vercel detectará los cambios automáticamente y desplegará una nueva versión

---

## Notas Importantes

⚠️ **localStorage en Producción:**
- Los datos en localStorage se guardan en el navegador de cada usuario
- Cada usuario tendrá su propia sesión
- Si limpias el navegador, se pierden los datos (esto es normal en MVP)

⚠️ **Datos Persistentes:**
- Para datos que persistan entre usuarios, necesitarás un backend y base de datos
- Para el MVP actual, localStorage es suficiente

---

## Soporte

Si tienes problemas:
- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment



