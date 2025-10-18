@echo off
echo ========================================
echo   HealthLens AI - Installation Script
echo ========================================
echo.

echo [1/3] Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Backend installation failed!
    pause
    exit /b 1
)
cd ..
echo Backend dependencies installed successfully!
echo.

echo [2/3] Installing AI Service Dependencies...
cd ai-service
call pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo ERROR: AI Service installation failed!
    pause
    exit /b 1
)
cd ..
echo AI Service dependencies installed successfully!
echo.

echo [3/3] Installing Frontend Dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Frontend installation failed!
    pause
    exit /b 1
)
cd ..
echo Frontend dependencies installed successfully!
echo.

echo ========================================
echo   Installation Complete!
echo ========================================
echo.
echo Next Steps:
echo 1. Set up MongoDB Atlas and get connection string
echo 2. Copy .env.example to .env in backend, ai-service, and frontend
echo 3. Fill in environment variables
echo 4. Run 'npm run seed' in backend folder to create demo users
echo 5. Use start.bat to run all services
echo.
pause
