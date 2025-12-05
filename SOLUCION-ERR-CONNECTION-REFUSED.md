# Solución: ERR_CONNECTION_REFUSED

## 🔍 ¿Qué significa este error?

`ERR_CONNECTION_REFUSED` significa que el servidor de desarrollo **no está corriendo** o no se inició correctamente.

---

## ✅ Solución Paso a Paso

### Paso 1: Verificar que el Servidor Esté Corriendo

**El servidor debe estar activo en la terminal.** Debes ver algo como:

```
▲ Next.js 14.0.4
- Local:        http://localhost:3000
- ready started server on 0.0.0.0:3000
```

**Si NO ves esto**, el servidor no está corriendo.

---

### Paso 2: Iniciar el Servidor

Abre CMD (no PowerShell) en la carpeta del proyecto:

```bash
cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"
npm run dev
```

**Espera** hasta que veas el mensaje de "ready started server".

---

### Paso 3: Verificar que Funcione

1. **NO cierres la terminal** (el servidor debe seguir corriendo)
2. Abre el navegador
3. Ve a: **http://localhost:3000**
4. Debería cargar la aplicación

---

## ❌ Problemas Comunes

### Problema 1: El Servidor No Inicia

**Síntomas:**
- Ejecutas `npm run dev` pero no aparece el mensaje de "ready"

**Solución:**
```bash
# Verificar que Node.js esté instalado
node --version

# Si no funciona, reinstalar dependencias
npm install

# Intentar de nuevo
npm run dev
```

---

### Problema 2: El Puerto 3000 Está Ocupado

**Síntomas:**
- Error: "Port 3000 is already in use"

**Solución A: Cerrar el proceso**
```bash
# En Windows, encontrar el proceso
netstat -ano | findstr :3000

# Matar el proceso (reemplaza PID con el número que aparezca)
taskkill /PID [PID] /F
```

**Solución B: Usar otro puerto**
```bash
npm run dev -- -p 3001
```
Luego abre: http://localhost:3001

---

### Problema 3: Dependencias Faltantes

**Síntomas:**
- Error: "Cannot find module"

**Solución:**
```bash
# Limpiar e instalar de nuevo
rmdir /s /q node_modules
del package-lock.json
npm install
npm run dev
```

---

### Problema 4: Estás en la URL Incorrecta

**Verifica que uses:**
- ✅ `http://localhost:3000` (correcto)
- ❌ `https://localhost:3000` (incorrecto - no uses https)
- ❌ `http://127.0.0.1:3000` (puede funcionar, pero mejor usa localhost)

---

## 🔧 Script de Diagnóstico

He creado un script que verifica todo automáticamente:

1. Haz doble clic en `diagnosticar-servidor.bat`
2. El script verificará todo e iniciará el servidor
3. Sigue las instrucciones que aparezcan

---

## 📋 Checklist de Verificación

Antes de abrir el navegador, verifica:

- [ ] Ejecutaste `npm run dev` en la terminal
- [ ] Ves el mensaje "ready started server" en la terminal
- [ ] La terminal sigue abierta (no la cerraste)
- [ ] No hay errores en la terminal
- [ ] Estás usando `http://localhost:3000` (no https)

---

## 🚀 Comandos Completos (Todo en Uno)

Copia y pega esto en CMD:

```bash
cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"

# Verificar Node.js
node --version
npm --version

# Instalar dependencias si es necesario
npm install

# Iniciar servidor
npm run dev
```

**Luego espera** hasta ver:
```
▲ Next.js 14.0.4
- Local:        http://localhost:3000
```

**Solo entonces** abre el navegador en http://localhost:3000

---

## ⚠️ Importante

**El servidor debe seguir corriendo mientras usas la aplicación.**

- ✅ **Correcto:** Terminal abierta con `npm run dev` corriendo
- ❌ **Incorrecto:** Cerrar la terminal o detener el proceso

Para detener el servidor, presiona `Ctrl + C` en la terminal.

---

## 🆘 Si Nada Funciona

1. **Cierra todas las terminales**
2. **Reinicia tu computadora** (a veces ayuda)
3. **Abre CMD nuevo** (no PowerShell)
4. **Ejecuta:**
   ```bash
   cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"
   npm install
   npm run dev
   ```
5. **Espera** el mensaje "ready started server"
6. **Abre** http://localhost:3000

---

## 📝 Resumen

1. ✅ Abre CMD en la carpeta `mvp`
2. ✅ Ejecuta `npm run dev`
3. ✅ **Espera** el mensaje "ready started server"
4. ✅ **NO cierres la terminal**
5. ✅ Abre http://localhost:3000 en el navegador

¿Qué mensaje ves cuando ejecutas `npm run dev`? Compártelo para ayudarte mejor.


