@echo off
echo ========================================
echo   Subir Lecker AR a GitHub
echo ========================================
echo.

REM Verificar si Git esta instalado
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Git no esta instalado
    pause
    exit /b 1
)

echo [1/4] Verificando URL del repositorio...
git remote -v
echo.

echo [2/4] Verificando estado de archivos...
git status
echo.

echo [3/4] Verificando commits...
git log --oneline -3
if %ERRORLEVEL% NEQ 0 (
    echo [ADVERTENCIA] No hay commits. Creando commit inicial...
    git add .
    git commit -m "Initial commit - Lecker AR MVP"
    echo Commit creado.
    echo.
)
echo.

echo [4/4] Haciendo push a GitHub...
echo.
git push -u origin main
if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo   ¡EXITO! Codigo subido a GitHub
    echo ========================================
    echo.
    echo Tu aplicacion esta en:
    echo https://github.com/amkuhnel/LECKER-AR
    echo.
    echo Siguiente paso: Desplegar en Vercel
    echo Ve a: https://vercel.com
    echo.
) else (
    echo.
    echo ========================================
    echo   Error al hacer push
    echo ========================================
    echo.
    echo Posibles soluciones:
    echo.
    echo 1. Si el repositorio tiene contenido, ejecuta:
    echo    git pull origin main --allow-unrelated-histories
    echo    git push -u origin main
    echo.
    echo 2. Si la rama se llama "master" en lugar de "main":
    echo    git branch -M main
    echo    git push -u origin main
    echo.
    echo 3. Verifica que tengas permisos en el repositorio
    echo.
)

echo ========================================
echo.
pause



