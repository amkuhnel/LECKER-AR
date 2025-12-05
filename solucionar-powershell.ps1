# Script para cambiar la política de ejecución de PowerShell
# Ejecuta este script como Administrador

Write-Host "Cambiando política de ejecución de PowerShell..." -ForegroundColor Yellow
Write-Host ""

# Cambiar política solo para el usuario actual (más seguro)
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

Write-Host ""
Write-Host "¡Listo! La política ha sido cambiada." -ForegroundColor Green
Write-Host "Ahora puedes ejecutar: npm install" -ForegroundColor Green
Write-Host ""
Write-Host "Presiona cualquier tecla para continuar..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")



