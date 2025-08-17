# Debug Tools Installation Script for Chandigarh University Feedback Portal
Write-Host "Installing Debug Tools for Chandigarh University Feedback Portal" -ForegroundColor Green
Write-Host "=============================================================" -ForegroundColor Green

# Check if Node.js is installed
Write-Host "`n1. Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Node.js is not installed. Please install Node.js first." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

# Check npm
Write-Host "`n2. Checking npm..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "npm version: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "ERROR: npm is not available." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

# Install dependencies
Write-Host "`n3. Installing npm dependencies..." -ForegroundColor Yellow
try {
    npm install
    Write-Host "Dependencies installed successfully!" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Failed to install dependencies." -ForegroundColor Red
    Write-Host "Try running: Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

# Run debug validation
Write-Host "`n4. Running debug validation..." -ForegroundColor Yellow
try {
    node debug.js
    Write-Host "Debug validation completed!" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Debug validation failed." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

# Create VS Code folder if it doesn't exist
Write-Host "`n5. Setting up VS Code debugging..." -ForegroundColor Yellow
if (!(Test-Path ".vscode")) {
    New-Item -ItemType Directory -Path ".vscode" | Out-Null
    Write-Host "Created .vscode directory" -ForegroundColor Green
}

Write-Host "`n=============================================================" -ForegroundColor Green
Write-Host "Debug tools installation completed successfully!" -ForegroundColor Green
Write-Host "`nAvailable commands:" -ForegroundColor Cyan
Write-Host "  npm start     - Start development server" -ForegroundColor White
Write-Host "  npm run dev   - Development mode with hot reload" -ForegroundColor White
Write-Host "  npm run debug - Run debug session" -ForegroundColor White
Write-Host "  npm run lint  - Check code quality" -ForegroundColor White
Write-Host "  npm run format - Format code" -ForegroundColor White
Write-Host "`nTo start debugging:" -ForegroundColor Cyan
Write-Host "  1. Open VS Code" -ForegroundColor White
Write-Host "  2. Press F5 to start debugging" -ForegroundColor White
Write-Host "  3. Or run: npm start" -ForegroundColor White
Write-Host "`n=============================================================" -ForegroundColor Green

Read-Host "Press Enter to continue" 