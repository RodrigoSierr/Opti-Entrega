@echo off
echo ========================================
echo    SISTEMA DE OPTICA - INICIANDO
echo ========================================
echo.

echo [1/4] Verificando dependencias del servidor...
cd server
if not exist node_modules (
    echo Instalando dependencias del servidor...
    npm install
) else (
    echo Dependencias del servidor ya instaladas.
)

echo.
echo [2/4] Compilando servidor...
npm run build
if %errorlevel% neq 0 (
    echo ERROR: Fallo en la compilacion del servidor
    pause
    exit /b 1
)

echo.
echo [3/4] Iniciando servidor...
start "Servidor Optica" cmd /k "npm start"

echo.
echo [4/4] Verificando dependencias del cliente...
cd ..\client
if not exist node_modules (
    echo Instalando dependencias del cliente...
    npm install
) else (
    echo Dependencias del cliente ya instaladas.
)

echo.
echo [5/5] Iniciando cliente...
start "Cliente Optica" cmd /k "npm start"

echo.
echo ========================================
echo    SISTEMA INICIADO CORRECTAMENTE
echo ========================================
echo.
echo Servidor: http://localhost:5000
echo Cliente:  http://localhost:3000
echo.
echo Presiona cualquier tecla para cerrar esta ventana...
pause > nul
