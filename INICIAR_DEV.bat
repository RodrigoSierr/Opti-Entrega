@echo off
echo ========================================
echo    SISTEMA DE OPTICA - MODO DESARROLLO
echo ========================================
echo.

echo Verificando dependencias...
if not exist node_modules (
    echo Instalando dependencias principales...
    npm install
)

if not exist server\node_modules (
    echo Instalando dependencias del servidor...
    cd server
    npm install
    cd ..
)

if not exist client\node_modules (
    echo Instalando dependencias del cliente...
    cd client
    npm install
    cd ..
)

echo.
echo ========================================
echo    INICIANDO EN MODO DESARROLLO
echo ========================================
echo.
echo Servidor: http://localhost:5000
echo Cliente:  http://localhost:3000
echo.
echo Presiona Ctrl+C para detener ambos servicios
echo.

npm run dev
