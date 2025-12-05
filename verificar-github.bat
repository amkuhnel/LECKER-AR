@echo off
echo ========================================
echo   Verificacion de Configuracion GitHub
echo ========================================
echo.

REM Verificar si Git esta instalado
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Git no esta instalado
    echo Por favor instala Git desde: https://git-scm.com/download/win
    pause
    exit /b 1
) else (
    echo [OK] Git esta instalado
    git --version
)
echo.

REM Verificar si estamos en un repositorio Git
if exist ".git" (
    echo [OK] Repositorio Git inicializado
) else (
    echo [ERROR] No es un repositorio Git
    echo Ejecuta primero: git init
    pause
    exit /b 1
)
echo.

REM Verificar URL del repositorio remoto
echo [VERIFICACION] URL del repositorio remoto:
git remote -v
if %ERRORLEVEL% EQU 0 (
    echo.
    echo [INFO] Si la URL contiene "TU_USUARIO", necesitas corregirla
    echo [INFO] La URL debe ser: https://github.com/TU_USUARIO/lecker-ar.git
) else (
    echo [ADVERTENCIA] No hay repositorio remoto configurado
    echo Necesitas ejecutar: git remote add origin URL_DEL_REPOSITORIO
)
echo.

REM Verificar estado de los archivos
echo [VERIFICACION] Estado de los archivos:
git status
echo.

REM Verificar commits
echo [VERIFICACION] Historial de commits:
git log --oneline -5
if %ERRORLEVEL% NEQ 0 (
    echo [ADVERTENCIA] No hay commits aun
    echo Ejecuta: git add . y luego git commit -m "mensaje"
)
echo.

echo ========================================
echo   Resumen
echo ========================================
echo.
echo Para verificar que todo esta bien:
echo.
echo 1. La URL debe ser correcta (no debe decir TU_USUARIO)
echo 2. Debe haber al menos un commit
echo 3. Los archivos deben estar agregados
echo.
echo Si todo esta OK, puedes hacer push con:
echo    git push -u origin main
echo.
echo ========================================
echo.
pause



