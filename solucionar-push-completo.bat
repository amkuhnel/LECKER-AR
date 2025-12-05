@echo off
echo ========================================
echo   Solucion Completa: Commit y Push
echo ========================================
echo.

REM Verificar si Git esta instalado
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Git no esta instalado
    pause
    exit /b 1
)

echo [1/5] Verificando estado actual...
git status
echo.

echo [2/5] Agregando todos los archivos...
git add .
if %ERRORLEVEL% EQU 0 (
    echo Archivos agregados correctamente
) else (
    echo [ERROR] No se pudieron agregar archivos
    pause
    exit /b 1
)
echo.

echo [3/5] Verificando si hay cambios para commitear...
git status --short
echo.

echo [4/5] Creando commit inicial...
git commit -m "Initial commit - Lecker AR MVP"
if %ERRORLEVEL% EQU 0 (
    echo Commit creado correctamente
) else (
    echo [ADVERTENCIA] No hay cambios para commitear o ya existe commit
    echo Verificando commits existentes...
    git log --oneline -1
)
echo.

echo [5/5] Verificando rama actual...
git branch
echo.

echo Configurando rama main...
git branch -M main
echo.

echo Verificando commits antes de push...
git log --oneline -1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] No hay commits. No se puede hacer push.
    echo Por favor ejecuta primero: git add . y git commit -m "mensaje"
    pause
    exit /b 1
)
echo.

echo ========================================
echo   Haciendo Push a GitHub
echo ========================================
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
    echo Posibles causas:
    echo 1. El repositorio remoto tiene contenido diferente
    echo 2. Problemas de autenticacion
    echo.
    echo Soluciones:
    echo.
    echo Si el repositorio tiene contenido:
    echo    git pull origin main --allow-unrelated-histories
    echo    git push -u origin main
    echo.
    echo Si necesitas autenticacion:
    echo    - GitHub puede pedirte usuario y contraseña
    echo    - O usar un Personal Access Token
    echo.
)

echo ========================================
echo.
pause



