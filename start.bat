@echo off
REM start.bat - Script de démarrage rapide (Windows)
REM Usage: start.bat

setlocal enabledelayedexpansion

echo ========================================
echo 🚀 Demarrage Atelier 6 RabbitMQ...
echo ========================================
echo.

REM Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js n'est pas installe
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js detecte : %NODE_VERSION%
echo.

REM Install dependencies
if not exist "orders-api\node_modules" (
    echo 📦 Installation des dépendances orders-api...
    cd orders-api
    call npm install
    cd ..
)

if not exist "email-worker\node_modules" (
    echo 📦 Installation des dépendances email-worker...
    cd email-worker
    call npm install
    cd ..
)

if not exist "admin-ui\node_modules" (
    echo 📦 Installation des dépendances admin-ui...
    cd admin-ui
    call npm install
    cd ..
)

if not exist "frontend\node_modules" (
    echo 📦 Installation des dépendances frontend...
    cd frontend
    call npm install
    cd ..
)

echo.
echo ✅ Dépendances OK
echo.

echo 🎬 Demarrage des services...
echo.
echo ⏳ Opening terminals in 3 seconds...
timeout /t 3 /nobreak

REM Start services in new terminals
start cmd /k "cd orders-api && npm start"
echo Terminal 1 opened: Orders API

timeout /t 1 /nobreak
start cmd /k "cd email-worker && npm start"
echo Terminal 2 opened: Email Worker

timeout /t 1 /nobreak
start cmd /k "cd admin-ui && npm start"
echo Terminal 3 opened: Admin UI

timeout /t 1 /nobreak
start cmd /k "cd frontend && npm start"
echo Terminal 4 opened: Frontend

echo.
echo =================================
echo ✅ Tous les services lancés !
echo =================================
echo.
echo Services actifs :
echo   • Orders API    : http://localhost:3000
echo   • Admin UI      : http://localhost:4000
echo   • Frontend      : http://localhost:3001 (s'ouvre auto)
echo   • Email Worker  : en attente...
echo.
echo 📖 Ouvre README.md pour plus d'infos
echo.
pause
