# GyanSetu One-Click Launcher (Powershell)
Write-Host "=================================================" -ForegroundColor Cyan
Write-Host "  Starting GyanSetu Adaptive Vernacular System  " -ForegroundColor Cyan
Write-Host "=================================================" -ForegroundColor Cyan

# Start FastAPI Server in a separate powershell window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd D:\gyansetu\backend; python -m uvicorn main:app --port 8000 --reload"

# Start Frontend Dev Server
cd D:\gyansetu\frontend
npm run dev
