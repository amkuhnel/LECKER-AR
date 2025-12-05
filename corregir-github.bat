@echo off
echo ========================================
echo   Corregir URL de GitHub
echo ========================================
echo.

REM Verificar si Git esta instalado
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Git no esta instalado
    echo Por favor instala Git desde: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo [1/5] Verificando Git...
git --version
echo.

echo [2/5] Verificando URL actual del repositorio...
git remote -v
echo.

echo [3/5] Eliminando URL incorrecta...
git remote remove origin 2>nul
if %ERRORLEVEL% EQU 0 (
    echo URL eliminada correctamente
) else (
    echo No habia URL configurada (esto esta bien)
)
echo.

echo [4/5] Configuracion de nueva URL
echo.
set /p GITHUB_USER="Ingresa tu usuario de GitHub: "
set /p REPO_NAME="Ingresa el nombre del repositorio (ej: lecker-ar): "

echo.
echo Agregando nueva URL: https://github.com/%GITHUB_USER%/%REPO_NAME%.git
git remote add origin https://github.com/%GITHUB_USER%/%REPO_NAME%.git
echo.

echo [5/5] Verificando nueva URL...
git remote -v
echo.

echo ========================================
echo   Siguiente paso: Hacer Push
echo ========================================
echo.
echo Ejecuta estos comandos:
echo.
echo    git branch -M main
echo    git push -u origin main
echo.
echo Si hay conflictos, ejecuta primero:
echo    git pull origin main --allow-unrelated-histories
echo.
echo ========================================
echo.
pause



