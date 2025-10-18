@echo off
echo ========================================
echo   HealthLens AI - Starting All Services
echo ========================================
echo.
echo Starting Backend, AI Service, and Frontend...
echo.
echo Opening 3 terminal windows...
echo.

start "HealthLens Backend" cmd /k "cd backend && npm run dev"
timeout /t 2 /nobreak >nul

start "HealthLens AI Service" cmd /k "cd ai-service && python app.py"
timeout /t 2 /nobreak >nul

start "HealthLens Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo   All Services Started!
echo ========================================
echo.
echo Backend:   http://localhost:5000
echo AI Service: http://localhost:5001
echo Frontend:   http://localhost:5173
echo.
echo Press any key to close this window...
pause >nul
