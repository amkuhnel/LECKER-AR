# Solución al Error de PowerShell

## Error:
```
npm : No se puede cargar el archivo... porque la ejecución de scripts está deshabilitada
```

## Solución Rápida (Recomendada): Usar CMD

**En lugar de PowerShell, usa CMD (Símbolo del sistema):**

1. Presiona `Win + R`
2. Escribe: `cmd`
3. Presiona Enter
4. Navega a la carpeta:
   ```bash
   cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"
   ```
5. Ejecuta:
   ```bash
   npm install
   npm run dev
   ```

---

## Solución Alternativa: Cambiar Política de PowerShell

Si prefieres usar PowerShell, sigue estos pasos:

### Opción A: Cambio Temporal (Solo para esta sesión)

1. Abre PowerShell como **Administrador**:
   - Presiona `Win + X`
   - Selecciona "Windows PowerShell (Administrador)" o "Terminal (Administrador)"

2. Ejecuta este comando:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

3. Cuando te pregunte, escribe `S` y presiona Enter

4. Cierra y vuelve a abrir PowerShell normal

5. Ahora puedes ejecutar:
   ```bash
   cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"
   npm install
   npm run dev
   ```

### Opción B: Cambio Solo para Esta Sesión (Sin Administrador)

En PowerShell normal, ejecuta:
```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
```

Luego ejecuta tus comandos npm. **Nota:** Este cambio solo dura mientras la ventana de PowerShell esté abierta.

---

## ¿Cuál Solución Usar?

**Recomendación:** Usa **CMD (Símbolo del sistema)** - es más simple y no requiere cambios de seguridad.

