@echo off
echo ========================================
echo   Subir Correcciones a GitHub
echo ========================================
echo.

cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"

echo [1/4] Verificando estado...
git status
echo.

echo [2/4] Agregando archivos modificados...
git add .
if %ERRORLEVEL% EQU 0 (
    echo Archivos agregados correctamente
) else (
    echo [ERROR] No se pudieron agregar archivos
    pause
    exit /b 1
)
echo.

echo [3/4] Creando commit...
git commit -m "Fix: Replace return null with empty fragment for build"
if %ERRORLEVEL% EQU 0 (
    echo Commit creado correctamente
) else (
    echo [ADVERTENCIA] Puede que no haya cambios para commitear
)
echo.

echo [4/4] Subiendo a GitHub...
git push
if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo   ¡EXITO! Cambios subidos a GitHub
    echo ========================================
    echo.
    echo Vercel detectara los cambios automaticamente
    echo y redesplegara en 1-2 minutos
    echo.
    echo Ve a tu proyecto en Vercel para ver el progreso:
    echo https://vercel.com/dashboard
    echo.
) else (
    echo.
    echo ========================================
    echo   Error al hacer push
    echo ========================================
    echo.
    echo Verifica que:
    echo 1. Estes conectado a internet
    echo 2. Tengas permisos en el repositorio
    echo 3. La URL del repositorio sea correcta
    echo.
)

echo ========================================
echo.
pause



