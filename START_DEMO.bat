@echo off
echo ========================================
echo   OPTIMA Risk Management Platform
echo   Demo Startup Script
echo ========================================
echo.

echo [1/3] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js is installed

echo.
echo [2/3] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo ✓ Dependencies installed

echo.
echo [3/3] Starting development server...
echo.
echo ========================================
echo   Demo Credentials:
echo   Email: admin@optima.com
echo   Password: admin123
echo   OR
echo   Email: demo@optima.com
echo   Password: demo
echo ========================================
echo.
echo Starting server... (Press Ctrl+C to stop)
echo.

call npm run dev

pause

