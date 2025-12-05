@echo off
echo ========================================
echo   Sincronizar Codigo Local con GitHub
echo ========================================
echo.

cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"

REM Verificar si Git esta instalado
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Git no esta instalado
    echo Por favor instala Git desde: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo [1/5] Verificando estado del repositorio...
echo.
git status
echo.

echo [2/5] Verificando diferencias con GitHub...
echo.
git fetch origin
if %ERRORLEVEL% NEQ 0 (
    echo [ADVERTENCIA] No se pudo conectar con GitHub
    echo Verifica tu conexion a internet y la URL del repositorio
    echo.
    git remote -v
    echo.
    pause
    exit /b 1
)
echo.

echo [3/5] Comparando con GitHub...
echo.
git status -sb
echo.

echo [4/5] Resumen de cambios...
echo.
echo Cambios locales no subidos:
git log origin/main..HEAD --oneline 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo (No hay commits locales nuevos)
)
echo.

echo Cambios en GitHub no descargados:
git log HEAD..origin/main --oneline 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo (No hay cambios nuevos en GitHub)
)
echo.

echo [5/5] Archivos modificados localmente:
git diff --name-only
if %ERRORLEVEL% NEQ 0 (
    echo (No hay archivos modificados)
)
echo.

echo ========================================
echo   Opciones de Sincronizacion
echo ========================================
echo.
echo Si hay cambios locales que no estan en GitHub:
echo   1. git add .
echo   2. git commit -m "Descripcion de cambios"
echo   3. git push
echo.
echo Si hay cambios en GitHub que no tienes localmente:
echo   1. git pull origin main
echo.
echo Si quieres forzar tu version local (CUIDADO):
echo   1. git push --force
echo.
echo ========================================
echo.
pause

