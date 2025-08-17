@echo off
echo Installing Debug Tools for Chandigarh University Feedback Portal
echo ==============================================================

echo.
echo 1. Checking Node.js installation...
node --version
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

echo.
echo 2. Installing npm dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies.
    echo Try running: Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
    pause
    exit /b 1
)

echo.
echo 3. Running debug validation...
node debug.js
if %errorlevel% neq 0 (
    echo ERROR: Debug validation failed.
    pause
    exit /b 1
)

echo.
echo 4. Setting up VS Code debugging...
if not exist ".vscode" mkdir .vscode

echo.
echo ==============================================================
echo Debug tools installation completed successfully!
echo.
echo Available commands:
echo   npm start     - Start development server
echo   npm run dev   - Development mode with hot reload
echo   npm run debug - Run debug session
echo   npm run lint  - Check code quality
echo   npm run format - Format code
echo.
echo To start debugging:
echo   1. Open VS Code
echo   2. Press F5 to start debugging
echo   3. Or run: npm start
echo.
echo ==============================================================
pause 