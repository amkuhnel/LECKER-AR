@echo off
echo ========================================
echo   Crear Commit Inicial
echo ========================================
echo.

REM Verificar si Git esta instalado
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Git no esta instalado
    pause
    exit /b 1
)

echo [1/3] Agregando todos los archivos...
git add .
if %ERRORLEVEL% EQU 0 (
    echo Archivos agregados correctamente
) else (
    echo [ERROR] No se pudieron agregar archivos
    pause
    exit /b 1
)
echo.

echo [2/3] Creando commit inicial...
git commit -m "Initial commit - Lecker AR MVP"
if %ERRORLEVEL% EQU 0 (
    echo Commit creado correctamente
) else (
    echo [ADVERTENCIA] Puede que no haya cambios para commitear
    echo o ya existe un commit previo
)
echo.

echo [3/3] Verificando commit...
git log --oneline -1
echo.

echo ========================================
echo   Siguiente paso: Hacer Push
echo ========================================
echo.
echo Ahora puedes hacer push con:
echo    git push -u origin main
echo.
echo O ejecuta: hacer-push.bat
echo.
echo ========================================
echo.
pause



