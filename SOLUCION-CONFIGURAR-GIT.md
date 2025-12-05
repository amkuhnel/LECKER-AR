# Solución: Configurar Git (Nombre y Email)

## ❌ Error

```
fatal: unable to auto-detect email address
```

Git necesita conocer tu nombre y email antes de crear commits.

## ✅ Solución Rápida

### Opción 1: Script Automático (Recomendado)

1. Haz doble clic en `configurar-git.bat`
2. Ingresa tu nombre cuando te lo pida
3. Ingresa tu email cuando te lo pida
4. ¡Listo!

### Opción 2: Comandos Manuales

Ejecuta estos comandos en CMD (reemplaza con tu información):

```bash
cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"

# Configurar nombre (usa tu nombre real o el que prefieras)
git config user.name "Andy"

# Configurar email (puede ser cualquier email, no tiene que ser real)
git config user.email "amkuh@example.com"
```

**Nota:** El email puede ser cualquier cosa, no tiene que ser real. Git solo lo usa para identificar tus commits.

---

## 📋 Configuración Recomendada

Para este proyecto, puedes usar:

```bash
git config user.name "Andy"
git config user.email "amkuhnel@users.noreply.github.com"
```

O si prefieres usar tu email real:

```bash
git config user.name "Andy"
git config user.email "tu-email-real@gmail.com"
```

---

## 🔍 Verificar Configuración

Después de configurar, verifica:

```bash
git config user.name
git config user.email
```

Debe mostrar el nombre y email que configuraste.

---

## 🚀 Después de Configurar

Una vez configurado, puedes crear el commit:

```bash
git add .
git commit -m "Initial commit - Lecker AR MVP"
git branch -M main
git push -u origin main
```

---

## 🌐 Configuración Global (Opcional)

Si quieres que esta configuración se aplique a TODOS tus proyectos Git:

```bash
git config --global user.name "Andy"
git config --global user.email "amkuhnel@users.noreply.github.com"
```

Si solo quieres que se aplique a ESTE proyecto (recomendado para MVP):

```bash
git config user.name "Andy"
git config user.email "amkuhnel@users.noreply.github.com"
```

---

## ✅ Comandos Completos (Todo en Uno)

Copia y pega esto en CMD:

```bash
cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"

# Configurar Git
git config user.name "Andy"
git config user.email "amkuhnel@users.noreply.github.com"

# Verificar
git config user.name
git config user.email

# Crear commit
git add .
git commit -m "Initial commit - Lecker AR MVP"
git branch -M main
git push -u origin main
```

---

## 📝 Notas Importantes

- **El email no tiene que ser real** - Puede ser cualquier cosa
- **El nombre puede ser cualquiera** - Usa el que prefieras
- **Esta configuración es solo para este proyecto** - No afecta otros proyectos
- **GitHub no verifica el email** - Solo lo usa para mostrar en commits

---

## 🆘 Si Aún Hay Problemas

1. Verifica que Git esté instalado: `git --version`
2. Verifica la configuración: `git config --list`
3. Si necesitas cambiar la configuración: `git config user.name "Nuevo Nombre"`



