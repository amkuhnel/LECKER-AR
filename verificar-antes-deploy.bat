@echo off
echo ========================================
echo   Verificacion Pre-Despliegue
echo ========================================
echo.

REM Verificar Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js no esta instalado
    pause
    exit /b 1
) else (
    echo [OK] Node.js instalado
    node --version
)
echo.

REM Verificar npm
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm no esta instalado
    pause
    exit /b 1
) else (
    echo [OK] npm instalado
    npm --version
)
echo.

REM Verificar que package.json existe
if exist "package.json" (
    echo [OK] package.json existe
) else (
    echo [ERROR] package.json no existe
    pause
    exit /b 1
)
echo.

REM Verificar que node_modules existe
if exist "node_modules" (
    echo [OK] node_modules existe
    echo.
    echo [INFO] Instalando/actualizando dependencias...
    call npm install
) else (
    echo [ADVERTENCIA] node_modules no existe
    echo [INFO] Instalando dependencias...
    call npm install
)
echo.

echo [VERIFICACION] Ejecutando build...
call npm run build
if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo   ¡BUILD EXITOSO!
    echo ========================================
    echo.
    echo Tu proyecto esta listo para desplegar en Vercel
    echo.
    echo Siguiente paso:
    echo 1. Ve a https://vercel.com
    echo 2. Inicia sesion con GitHub
    echo 3. Importa el proyecto LECKER-AR
    echo 4. Click Deploy
    echo.
) else (
    echo.
    echo ========================================
    echo   ERROR EN EL BUILD
    echo ========================================
    echo.
    echo Hay errores que deben corregirse antes de desplegar
    echo.
    echo Revisa los errores arriba y corrigelos
    echo Luego ejecuta este script nuevamente
    echo.
)

echo ========================================
echo.
pause



