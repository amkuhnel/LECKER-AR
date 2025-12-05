@echo off
echo ========================================
echo   Lecker AR - Iniciando Aplicacion
echo ========================================
echo.

REM Verificar si Node.js esta instalado
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js no esta instalado o no esta en el PATH
    echo Por favor instala Node.js desde https://nodejs.org/
    pause
    exit /b 1
)

echo [1/3] Verificando Node.js...
node --version
npm --version
echo.

REM Verificar si node_modules existe
if not exist "node_modules" (
    echo [2/3] Instalando dependencias (esto puede tomar varios minutos)...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Fallo la instalacion de dependencias
        pause
        exit /b 1
    )
    echo.
) else (
    echo [2/3] Dependencias ya instaladas
    echo.
)

echo [3/3] Iniciando servidor de desarrollo...
echo.
echo La aplicacion estara disponible en: http://localhost:3000
echo Presiona Ctrl+C para detener el servidor
echo.

call npm run dev

pause



