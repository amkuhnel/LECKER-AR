@echo off
echo ========================================
echo   Subir Lecker AR a GitHub
echo ========================================
echo.

REM Verificar si Git esta instalado
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Git no esta instalado
    echo.
    echo Por favor instala Git desde: https://git-scm.com/download/win
    echo.
    pause
    exit /b 1
)

echo [1/4] Verificando Git...
git --version
echo.

echo [2/4] Inicializando repositorio...
if exist ".git" (
    echo Repositorio Git ya existe
) else (
    git init
    echo Repositorio inicializado
)
echo.

echo [3/4] Agregando archivos...
git add .
echo Archivos agregados
echo.

echo [4/4] Haciendo commit...
git commit -m "Initial commit - Lecker AR MVP"
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ADVERTENCIA: Puede que no haya cambios para commitear
    echo o ya existe un commit previo
)
echo.

echo ========================================
echo   Siguiente paso:
echo ========================================
echo.
echo 1. Ve a https://github.com y crea un nuevo repositorio
echo 2. Copia la URL del repositorio (ej: https://github.com/usuario/lecker-ar.git)
echo 3. Ejecuta estos comandos:
echo.
echo    git remote add origin URL_DEL_REPOSITORIO
echo    git branch -M main
echo    git push -u origin main
echo.
echo ========================================
echo.
pause



