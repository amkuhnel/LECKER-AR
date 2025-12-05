# Ejecutar Proyecto Lecker AR - Guía Rápida

## ✅ Estado Actual

El mensaje que recibiste es **NORMAL**:
- ✅ Las dependencias están instaladas correctamente
- ✅ 390 paquetes instalados
- ⚠️ Hay 3 vulnerabilidades (comunes en proyectos, no críticas para desarrollo)

---

## 🚀 Ejecutar la Aplicación (Ahora)

### Opción 1: Script Automático

1. Ve a: `C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp`
2. Haz doble clic en `iniciar.bat`
3. Espera a que aparezca "ready started server"
4. Abre: http://localhost:3000

### Opción 2: Comandos Manuales

En CMD (no PowerShell), ejecuta:

```bash
cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"
npm run dev
```

**Espera** hasta ver:
```
▲ Next.js 14.0.4
- Local:        http://localhost:3000
- ready started server on 0.0.0.0:3000
```

Luego abre: **http://localhost:3000**

---

## 🔒 Sobre las Vulnerabilidades (Opcional)

Las vulnerabilidades son comunes en proyectos Node.js y **NO impiden que la app funcione** en desarrollo.

### Si Quieres Corregirlas (Opcional):

```bash
npm audit fix
```

**Nota:** Esto puede actualizar algunas dependencias. Si hay problemas después, puedes revertir con `npm install`.

---

## 📋 Pasos Completos

1. ✅ `npm install` - Ya lo hiciste (dependencias instaladas)
2. ⏭️ `npm run dev` - Ejecuta esto ahora
3. ⏭️ Espera "ready started server"
4. ⏭️ Abre http://localhost:3000

---

## 🎯 Credenciales de Prueba

Cuando la app cargue:
- **Usuario:** `demo`
- **Contraseña:** `demo123`

O usa el botón "🚀 Usar Usuario de Prueba"

---

## ⚠️ Importante

- **NO cierres la terminal** mientras uses la app
- El servidor debe seguir corriendo
- Para detener: Presiona `Ctrl + C` en la terminal

---

## 🆘 Si Hay Problemas

### Error: "Port 3000 is already in use"
```bash
npm run dev -- -p 3001
```
Luego abre: http://localhost:3001

### Error: "Cannot find module"
```bash
npm install
npm run dev
```

---

## ✅ Resumen

1. Ejecuta: `npm run dev`
2. Espera: "ready started server"
3. Abre: http://localhost:3000
4. ¡Listo!


