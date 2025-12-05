@echo off
echo ========================================
echo   Configurar Git (Nombre y Email)
echo ========================================
echo.

REM Verificar si Git esta instalado
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Git no esta instalado
    pause
    exit /b 1
)

echo Configurando Git con tu informacion...
echo.

set /p GIT_NAME="Ingresa tu nombre (ej: Andy): "
set /p GIT_EMAIL="Ingresa tu email (ej: amkuh@example.com): "

echo.
echo Configurando nombre de usuario...
git config user.name "%GIT_NAME%"
if %ERRORLEVEL% EQU 0 (
    echo Nombre configurado: %GIT_NAME%
) else (
    echo [ERROR] No se pudo configurar el nombre
    pause
    exit /b 1
)

echo.
echo Configurando email...
git config user.email "%GIT_EMAIL%"
if %ERRORLEVEL% EQU 0 (
    echo Email configurado: %GIT_EMAIL%
) else (
    echo [ERROR] No se pudo configurar el email
    pause
    exit /b 1
)

echo.
echo Verificando configuracion...
git config user.name
git config user.email
echo.

echo ========================================
echo   Configuracion completada
echo ========================================
echo.
echo Ahora puedes crear commits.
echo.
echo Siguiente paso: Ejecutar crear-commit-inicial.bat
echo O ejecutar estos comandos:
echo    git add .
echo    git commit -m "Initial commit - Lecker AR MVP"
echo.
echo ========================================
echo.
pause



