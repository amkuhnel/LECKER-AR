@echo off
echo ========================================
echo   Diagnosticar Servidor de Desarrollo
echo ========================================
echo.

cd "C:\Users\amkuh\OneDrive\Documents\ANDY\LECKER AR\mvp"

echo [1/5] Verificando Node.js...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js no esta instalado
    echo Por favor instala Node.js desde: https://nodejs.org/
    pause
    exit /b 1
) else (
    echo [OK] Node.js instalado
    node --version
)
echo.

echo [2/5] Verificando npm...
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm no esta disponible
    pause
    exit /b 1
) else (
    echo [OK] npm instalado
    npm --version
)
echo.

echo [3/5] Verificando dependencias...
if not exist "node_modules" (
    echo [ADVERTENCIA] node_modules no existe
    echo Instalando dependencias...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo [ERROR] Fallo la instalacion de dependencias
        pause
        exit /b 1
    )
) else (
    echo [OK] Dependencias instaladas
)
echo.

echo [4/5] Verificando si el puerto 3000 esta en uso...
netstat -ano | findstr :3000 >nul
if %ERRORLEVEL% EQU 0 (
    echo [ADVERTENCIA] El puerto 3000 esta en uso
    echo Puede que ya haya un servidor corriendo
    echo.
    echo Opciones:
    echo 1. Cerrar el proceso que usa el puerto 3000
    echo 2. Usar otro puerto: npm run dev -- -p 3001
    echo.
) else (
    echo [OK] Puerto 3000 disponible
)
echo.

echo [5/5] Iniciando servidor de desarrollo...
echo.
echo El servidor se iniciara en: http://localhost:3000
echo Presiona Ctrl+C para detener el servidor
echo.
echo ========================================
echo.

call npm run dev

pause


