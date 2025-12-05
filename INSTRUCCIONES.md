# Instrucciones para Ejecutar Lecker AR

## Requisitos Previos

### 1. Instalar Node.js

Si no tienes Node.js instalado:

1. Ve a https://nodejs.org/
2. Descarga la versión LTS (Long Term Support) - recomendada
3. Ejecuta el instalador y sigue las instrucciones
4. Asegúrate de marcar la opción "Add to PATH" durante la instalación

**Verificar instalación:**
Abre PowerShell o CMD y ejecuta:
```bash
node --version
npm --version
```

Deberías ver números de versión (ej: v20.x.x y 10.x.x)

## Pasos para Ejecutar la Aplicación

### Paso 1: Abrir Terminal en la Carpeta del Proyecto

1. Abre el Explorador de Archivos de Windows
2. Navega a: `C:\Users\amkuh\OneDrive\Documents\LECKER AR\mvp`
3. Haz clic derecho en la carpeta `mvp`
4. Selecciona "Abrir en Terminal" o "Abrir PowerShell aquí"

**Alternativa:** Abre PowerShell/CMD y ejecuta:
```bash
cd "C:\Users\amkuh\OneDrive\Documents\LECKER AR\mvp"
```

### Paso 2: Instalar Dependencias

En la terminal, ejecuta:
```bash
npm install
```

Este comando descargará e instalará todas las dependencias necesarias (Next.js, React, TypeScript, Tailwind CSS, etc.). Esto puede tomar varios minutos la primera vez.

**Nota:** Si aparece algún error, asegúrate de tener Node.js instalado correctamente.

### Paso 3: Ejecutar la Aplicación en Modo Desarrollo

Una vez que termine la instalación, ejecuta:
```bash
npm run dev
```

Deberías ver un mensaje como:
```
▲ Next.js 14.0.4
- Local:        http://localhost:3000
- ready started server on 0.0.0.0:3000
```

### Paso 4: Abrir en el Navegador

1. Abre tu navegador web (Chrome, Edge, Firefox, etc.)
2. Ve a: **http://localhost:3000**
3. ¡La aplicación debería estar funcionando!

## Comandos Disponibles

- `npm run dev` - Inicia el servidor de desarrollo (usa este para desarrollo)
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción (después de build)
- `npm run lint` - Verifica errores en el código

## Solución de Problemas

### Error: "npm no se reconoce como comando"
- **Solución:** Node.js no está instalado o no está en el PATH. Reinstala Node.js y asegúrate de marcar "Add to PATH".

### Error: "Cannot find module"
- **Solución:** Ejecuta `npm install` nuevamente para instalar las dependencias.

### Error: "Port 3000 is already in use"
- **Solución:** El puerto 3000 está ocupado. Puedes:
  - Cerrar la otra aplicación que usa el puerto 3000
  - O cambiar el puerto ejecutando: `npm run dev -- -p 3001`

### La página no carga
- Verifica que el servidor esté corriendo (deberías ver mensajes en la terminal)
- Asegúrate de estar en http://localhost:3000 (no https)
- Prueba recargar la página (F5 o Ctrl+R)

## Detener el Servidor

Para detener el servidor de desarrollo, presiona `Ctrl + C` en la terminal.

## Próxima Vez

La próxima vez que quieras ejecutar la aplicación, solo necesitas:

1. Abrir terminal en la carpeta del proyecto
2. Ejecutar: `npm run dev`
3. Abrir http://localhost:3000 en el navegador

**Nota:** No necesitas ejecutar `npm install` cada vez, solo la primera vez o cuando agregues nuevas dependencias.



