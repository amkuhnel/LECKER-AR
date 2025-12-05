@echo off
echo ========================================
echo   Verificar Sincronizacion con GitHub
echo ========================================
echo.

cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"

REM Verificar si Git esta instalado
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Git no esta instalado
    pause
    exit /b 1
)

echo Verificando estado de sincronizacion...
echo.

REM Actualizar referencias remotas
git fetch origin >nul 2>&1

REM Verificar estado
git status -sb

echo.
echo ========================================
echo   Interpretacion
echo ========================================
echo.
echo Si dice "Your branch is up to date":
echo   [OK] Todo esta sincronizado
echo.
echo Si dice "Your branch is ahead":
echo   [INFO] Tienes cambios locales no subidos
echo   Ejecuta: git push origin main
echo.
echo Si dice "Your branch is behind":
echo   [INFO] Hay cambios en GitHub no descargados
echo   Ejecuta: git pull origin main
echo.
echo Si dice "have diverged":
echo   [ADVERTENCIA] Hay diferencias en ambos lados
echo   Ejecuta: git pull origin main
echo.
echo ========================================
echo.
pause

