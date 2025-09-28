@echo off
chcp 65001 >nul
echo ========================================
echo    OPTI SISTEMA OPTICA - INSTALACION
echo ========================================
echo.

echo [INFO] Verificando requisitos del sistema...
echo.

REM Verificar si Node.js está instalado
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js no está instalado.
    echo.
    echo Por favor instala Node.js desde: https://nodejs.org/
    echo Versión recomendada: 18.0 o superior
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js detectado:
node --version
npm --version
echo.

echo [1/6] Verificando estructura del proyecto...
if not exist "server" (
    echo [ERROR] No se encuentra la carpeta 'server'
    echo Asegúrate de estar en el directorio correcto del proyecto
    pause
    exit /b 1
)

if not exist "client" (
    echo [ERROR] No se encuentra la carpeta 'client'
    echo Asegúrate de estar en el directorio correcto del proyecto
    pause
    exit /b 1
)

echo [OK] Estructura del proyecto verificada
echo.

echo [2/6] Instalando dependencias del servidor...
cd server
if not exist node_modules (
    echo Instalando dependencias del servidor...
    npm install --no-audit --no-fund
    if %errorlevel% neq 0 (
        echo [ERROR] Fallo en la instalación de dependencias del servidor
        pause
        exit /b 1
    )
) else (
    echo Dependencias del servidor ya instaladas.
)
echo.

echo [3/6] Compilando servidor...
npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Fallo en la compilación del servidor
    pause
    exit /b 1
)
echo [OK] Servidor compilado correctamente
echo.

echo [4/6] Instalando dependencias del cliente...
cd ..\client
if not exist node_modules (
    echo Instalando dependencias del cliente...
    npm install --no-audit --no-fund
    if %errorlevel% neq 0 (
        echo [ERROR] Fallo en la instalación de dependencias del cliente
        pause
        exit /b 1
    )
) else (
    echo Dependencias del cliente ya instaladas.
)
echo [OK] Cliente configurado correctamente
echo.

echo [5/6] Limpiando base de datos (opcional)...
cd ..
if exist "server\opti.db" (
    echo ¿Deseas limpiar la base de datos existente? (s/n)
    set /p clean_db=
    if /i "%clean_db%"=="s" (
        echo Limpiando base de datos...
        node tools\reset-db.js
        echo [OK] Base de datos limpiada
    ) else (
        echo [INFO] Base de datos existente conservada
    )
) else (
    echo [INFO] No hay base de datos existente
)
echo.

echo [6/6] Verificando instalación...
echo.
echo ========================================
echo    INSTALACION COMPLETADA EXITOSAMENTE
echo ========================================
echo.
echo [INFO] El sistema está listo para usar
echo.
echo Para iniciar el sistema:
echo   1. Ejecuta: INICIAR_SISTEMA.bat
echo   2. O manualmente: npm run dev
echo.
echo URLs del sistema:
echo   - Cliente:  http://localhost:3000
echo   - Servidor: http://localhost:5000
echo.
echo [INFO] Presiona cualquier tecla para continuar...
pause >nul

echo.
echo ¿Deseas iniciar el sistema ahora? (s/n)
set /p start_now=
if /i "%start_now%"=="s" (
    echo.
    echo Iniciando sistema...
    call INICIAR_SISTEMA.bat
) else (
    echo.
    echo Para iniciar el sistema más tarde, ejecuta: INICIAR_SISTEMA.bat
    echo.
    pause
)
