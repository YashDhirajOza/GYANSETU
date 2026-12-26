# GyanSetu One-Click Launcher (Powershell)
Write-Host "=================================================" -ForegroundColor Cyan
Write-Host "  Starting GyanSetu Adaptive Vernacular System  " -ForegroundColor Cyan
Write-Host "=================================================" -ForegroundColor Cyan

# Start FastAPI Server in a separate powershell window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd `"$PSScriptRoot\backend`"; python -m uvicorn main:app --port 8000 --reload"

# Start Frontend Dev Server
Set-Location "$PSScriptRoot\frontend"
npm run dev
