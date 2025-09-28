@echo off
title Sistema Optica - Modo Rapido
color 0A

echo.
echo  ██████╗ ██████╗ ████████╗██╗    ███████╗██╗   ██╗███████╗████████╗███████╗███╗   ███╗
echo  ██╔══██╗██╔═══██╗╚══██╔══╝██║    ██╔════╝╚██╗ ██╔╝██╔════╝╚══██╔══╝██╔════╝████╗ ████║
echo  ██████╔╝██████╔╝   ██║   ██║    █████╗   ╚████╔╝ ███████╗   ██║   █████╗  ██╔████╔██║
echo  ██╔═══╝ ██╔═══╝    ██║   ██║    ██╔══╝    ╚██╔╝  ╚════██║   ██║   ██╔══╝  ██║╚██╔╝██║
echo  ██║     ██║        ██║   ██║    ███████╗   ██║   ███████║   ██║   ███████╗██║ ╚═╝ ██║
echo  ╚═╝     ╚═╝        ╚═╝   ╚═╝    ╚══════╝   ╚═╝   ╚══════╝   ╚═╝   ╚══════╝╚═╝     ╚═╝
echo.
echo                           🚀 INICIANDO SISTEMA EN MODO DESARROLLO 🚀
echo.

REM Verificar si Node.js está instalado
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ ERROR: Node.js no está instalado
    echo.
    echo Por favor instala Node.js desde: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js detectado
node --version

REM Verificar dependencias principales
if not exist node_modules (
    echo.
    echo 📦 Instalando dependencias principales...
    npm install --silent
    if %errorlevel% neq 0 (
        echo ❌ Error instalando dependencias principales
        pause
        exit /b 1
    )
    echo ✅ Dependencias principales instaladas
)

REM Verificar dependencias del servidor
if not exist server\node_modules (
    echo.
    echo 📦 Instalando dependencias del servidor...
    cd server
    npm install --silent
    if %errorlevel% neq 0 (
        echo ❌ Error instalando dependencias del servidor
        pause
        exit /b 1
    )
    cd ..
    echo ✅ Dependencias del servidor instaladas
)

REM Verificar dependencias del cliente
if not exist client\node_modules (
    echo.
    echo 📦 Instalando dependencias del cliente...
    cd client
    npm install --silent
    if %errorlevel% neq 0 (
        echo ❌ Error instalando dependencias del cliente
        pause
        exit /b 1
    )
    cd ..
    echo ✅ Dependencias del cliente instaladas
)

echo.
echo ========================================
echo    🌐 INICIANDO SERVICIOS
echo ========================================
echo.
echo 📡 Servidor: http://localhost:5000
echo 🖥️  Cliente:  http://localhost:3000
echo.
echo 💡 Presiona Ctrl+C para detener ambos servicios
echo 💡 El navegador se abrirá automáticamente
echo.

REM Iniciar en modo desarrollo
npm run dev

echo.
echo 👋 Sistema detenido. ¡Hasta luego!
pause
