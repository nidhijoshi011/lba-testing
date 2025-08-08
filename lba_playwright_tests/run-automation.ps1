# RPT OpenFin Automation Test Runner - PowerShell Version

Write-Host "🚀 RPT OpenFin Automation Test Runner" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""

function Test-FileExists {
    param([string]$Path)
    return Test-Path -Path $Path -PathType Leaf
}

function Wait-ForUserConfirmation {
    param([string]$Message)
    Write-Host $Message -ForegroundColor Yellow
    Read-Host "Press Enter to continue or Ctrl+C to exit"
}

try {
    # Step 1: Run Python automation
    Write-Host "📱 Step 1: Running Python automation..." -ForegroundColor Cyan
    Write-Host "This will:" -ForegroundColor White
    Write-Host "- Launch OpenFin application" -ForegroundColor White
    Write-Host "- Perform login with TOTP" -ForegroundColor White
    Write-Host "- Click RPT from dock" -ForegroundColor White
    Write-Host "- Capture WebSocket URL to .env" -ForegroundColor White
    Write-Host ""
    
    $pythonDir = Join-Path $PSScriptRoot "..\lba-native-actions"
    
    if (-not (Test-Path $pythonDir)) {
        throw "Python automation directory not found: $pythonDir"
    }
    
    Set-Location $pythonDir
    $pythonResult = python main.py
    
    if ($LASTEXITCODE -ne 0) {
        throw "Python automation failed with exit code $LASTEXITCODE"
    }
    
    Write-Host "✅ Python automation completed successfully" -ForegroundColor Green
    Write-Host ""
    
    # Step 2: Verify .env file
    Write-Host "📋 Step 2: Verifying .env file..." -ForegroundColor Cyan
    $envPath = Join-Path $PSScriptRoot "..\.env"
    
    if (-not (Test-FileExists $envPath)) {
        throw ".env file not found at $envPath. Python automation may have failed."
    }
    
    $envContent = Get-Content $envPath -Raw
    Write-Host "✅ .env file content: $($envContent.Trim())" -ForegroundColor Green
    Write-Host ""
    
    if (-not $envContent.Contains("WS_ENDPOINT=ws://")) {
        throw "Invalid .env file content. WebSocket URL not found."
    }
    
    # Step 3: Wait for RPT to load
    Write-Host "⏳ Step 3: Waiting for RPT application to fully load..." -ForegroundColor Cyan
    Start-Sleep -Seconds 5
    
    # Step 4: Run debug script (optional)
    Write-Host "🔍 Step 4: Running CDP connection debug..." -ForegroundColor Cyan
    Set-Location $PSScriptRoot
    
    try {
        npx ts-node debug/test-cdp-connection.ts
        Write-Host "✅ Debug completed" -ForegroundColor Green
        Write-Host ""
    }
    catch {
        Write-Host "⚠️ Debug script failed, but continuing with tests" -ForegroundColor Yellow
        Write-Host ""
    }
    
    # Step 5: Run Playwright tests
    Write-Host "🎭 Step 5: Running Playwright tests..." -ForegroundColor Cyan
    npx playwright test tests/rpt.spec.ts --headed
    
    if ($LASTEXITCODE -ne 0) {
        throw "Playwright tests failed with exit code $LASTEXITCODE"
    }
    
    Write-Host ""
    Write-Host "🎉 All steps completed successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Files generated:" -ForegroundColor White
    Write-Host "- .env (WebSocket endpoint)" -ForegroundColor White
    Write-Host "- debug-rpt-page.png (screenshot)" -ForegroundColor White
    Write-Host "- debug-page-content.html (page HTML)" -ForegroundColor White
    Write-Host "- rpt-page-debug.png (test screenshot)" -ForegroundColor White
    
}
catch {
    Write-Host ""
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
    Write-Host "🔧 Troubleshooting tips:" -ForegroundColor Yellow
    Write-Host "1. Check that OpenFin application launched correctly" -ForegroundColor White
    Write-Host "2. Verify login credentials in config/config.py" -ForegroundColor White
    Write-Host "3. Ensure RPT button is clickable in the dock" -ForegroundColor White
    Write-Host "4. Check the generated screenshot files for visual confirmation" -ForegroundColor White
    Write-Host "5. Review the TROUBLESHOOTING.md file for detailed help" -ForegroundColor White
    Write-Host ""
    Write-Host "Current location: $(Get-Location)" -ForegroundColor Gray
    Write-Host "Python directory: $pythonDir" -ForegroundColor Gray
    Write-Host "Env file path: $envPath" -ForegroundColor Gray
    
    exit 1
}
