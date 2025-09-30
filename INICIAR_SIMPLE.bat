@echo off
title Sistema Optica - Iniciar (simple)
color 0A

REM Ir a la carpeta del proyecto (raiz)
cd /d "%~dp0"

echo ========================================
echo    INICIANDO SISTEMA (npm run dev)
echo ========================================
echo.
echo Servidor: http://localhost:5000
echo Cliente:  http://localhost:3000
echo.
echo Presiona Ctrl+C para detener ambos servicios
echo.

npm run dev

echo.
echo Sistema detenido. Presiona una tecla para cerrar...
pause > nul


