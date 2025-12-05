@echo off
echo ========================================
echo   Corregir Errores de Build
echo ========================================
echo.

cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"

echo [1/4] Verificando Node.js y npm...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js no esta instalado
    pause
    exit /b 1
)
node --version
npm --version
echo.

echo [2/4] Instalando/actualizando dependencias...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Fallo la instalacion de dependencias
    pause
    exit /b 1
)
echo.

echo [3/4] Verificando archivos necesarios...
if not exist "package.json" (
    echo [ERROR] package.json no existe
    pause
    exit /b 1
)
if not exist "next.config.js" (
    echo [ADVERTENCIA] next.config.js no existe, creando...
    echo module.exports = {} > next.config.js
)
if not exist "tsconfig.json" (
    echo [ERROR] tsconfig.json no existe
    pause
    exit /b 1
)
echo.

echo [4/4] Ejecutando build (esto mostrara los errores)...
echo.
call npm run build
echo.

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo   ¡BUILD EXITOSO!
    echo ========================================
    echo.
    echo Ahora puedes desplegar en Vercel
    echo.
    echo Siguiente paso:
    echo 1. Haz push a GitHub: git push
    echo 2. Vercel detectara los cambios y redesplegara
    echo.
) else (
    echo.
    echo ========================================
    echo   ERRORES ENCONTRADOS
    echo ========================================
    echo.
    echo Revisa los errores arriba
    echo Los errores mas comunes son:
    echo.
    echo 1. Errores de TypeScript - Corrige los tipos
    echo 2. Modulos faltantes - Ejecuta: npm install
    echo 3. Archivos faltantes - Verifica que todos los archivos existan
    echo 4. Errores de sintaxis - Revisa el codigo
    echo.
    echo Despues de corregir, ejecuta este script nuevamente
    echo.
)

echo ========================================
echo.
pause



