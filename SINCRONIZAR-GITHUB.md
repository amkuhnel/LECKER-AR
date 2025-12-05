# Sincronizar Código Local con GitHub

## 🔍 Verificar Estado Actual

### Opción 1: Script Automático (Recomendado)

1. Haz doble clic en `sincronizar-github.bat`
2. El script te mostrará:
   - Cambios locales no subidos
   - Cambios en GitHub no descargados
   - Archivos modificados

### Opción 2: Comandos Manuales

Abre CMD en la carpeta del proyecto:

```bash
cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"

# Ver estado actual
git status

# Ver diferencias con GitHub
git fetch origin
git status -sb
```

---

## 📊 Entender el Estado

### Estado: "Your branch is up to date"
✅ **Todo está sincronizado** - Tu código local y GitHub son iguales

### Estado: "Your branch is ahead of 'origin/main' by X commits"
⚠️ **Tienes cambios locales** que no están en GitHub
- Necesitas hacer `git push`

### Estado: "Your branch is behind 'origin/main' by X commits"
⚠️ **Hay cambios en GitHub** que no tienes localmente
- Necesitas hacer `git pull`

### Estado: "Your branch and 'origin/main' have diverged"
⚠️ **Hay diferencias en ambos lados**
- Necesitas sincronizar manualmente

---

## 🔄 Sincronizar: Subir Cambios Locales a GitHub

Si tienes cambios locales que quieres subir:

```bash
cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"

# 1. Ver qué archivos cambiaron
git status

# 2. Agregar todos los cambios
git add .

# 3. Crear commit
git commit -m "Actualizar código local"

# 4. Subir a GitHub
git push origin main
```

---

## ⬇️ Sincronizar: Descargar Cambios de GitHub

Si hay cambios en GitHub que quieres descargar:

```bash
cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"

# Descargar y fusionar cambios
git pull origin main
```

---

## 🔀 Sincronizar: Ambos Tienen Cambios

Si tanto tu PC como GitHub tienen cambios diferentes:

### Opción A: Priorizar GitHub (Descargar primero)

```bash
git pull origin main
# Resolver conflictos si los hay
git push origin main
```

### Opción B: Priorizar Local (Forzar tu versión)

⚠️ **CUIDADO:** Esto sobrescribirá GitHub con tu versión local

```bash
git push origin main --force
```

---

## ✅ Verificar que Están Sincronizados

Después de sincronizar, verifica:

```bash
git status
```

Debe mostrar: **"Your branch is up to date with 'origin/main'"**

---

## 📋 Comandos Útiles

### Ver diferencias específicas

```bash
# Ver qué archivos cambiaron
git diff --name-only

# Ver cambios en un archivo específico
git diff nombre-archivo.tsx

# Ver historial de commits
git log --oneline -10
```

### Ver estado detallado

```bash
# Estado completo
git status

# Estado resumido
git status -sb

# Ver commits locales vs remotos
git log HEAD..origin/main --oneline  # Cambios en GitHub
git log origin/main..HEAD --oneline  # Cambios locales
```

---

## 🎯 Flujo Recomendado

### Antes de Trabajar:

```bash
# 1. Descargar últimos cambios de GitHub
git pull origin main

# 2. Verificar que todo está actualizado
git status
```

### Después de Hacer Cambios:

```bash
# 1. Ver qué cambió
git status

# 2. Agregar cambios
git add .

# 3. Crear commit
git commit -m "Descripción de los cambios"

# 4. Subir a GitHub
git push origin main
```

---

## 🆘 Solución de Problemas

### Error: "Your branch and 'origin/main' have diverged"

**Solución:**
```bash
# Opción 1: Fusionar cambios
git pull origin main --no-rebase

# Opción 2: Si quieres tu versión local
git push origin main --force
```

### Error: "Updates were rejected"

**Solución:**
```bash
# Primero descarga los cambios
git pull origin main

# Luego sube los tuyos
git push origin main
```

### Error: "Merge conflict"

**Solución:**
1. Abre los archivos con conflictos
2. Busca las marcas `<<<<<<<`, `=======`, `>>>>>>>`
3. Resuelve los conflictos manualmente
4. Ejecuta:
   ```bash
   git add .
   git commit -m "Resolver conflictos"
   git push origin main
   ```

---

## 📝 Resumen Rápido

### Verificar estado:
```bash
git status
```

### Subir cambios locales:
```bash
git add .
git commit -m "Mensaje"
git push origin main
```

### Descargar cambios de GitHub:
```bash
git pull origin main
```

### Verificar que están iguales:
```bash
git status
# Debe decir: "Your branch is up to date"
```

---

## ✅ Checklist de Sincronización

- [ ] Ejecuté `git status` para ver el estado
- [ ] Subí mis cambios locales (si los hay)
- [ ] Descargué cambios de GitHub (si los hay)
- [ ] Verifiqué que `git status` dice "up to date"
- [ ] El código local y GitHub están sincronizados

---

## 🎯 Comando Todo-en-Uno

Para verificar y sincronizar todo:

```bash
cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"

# Ver estado
git status

# Descargar cambios de GitHub
git pull origin main

# Si hay cambios locales, subirlos
git add .
git commit -m "Sincronizar cambios"
git push origin main

# Verificar final
git status
```

