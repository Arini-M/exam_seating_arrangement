@echo off
echo Setting up Exam Seating Arrangement System...

echo.
echo Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Failed to install backend dependencies
    pause
    exit /b 1
)

echo.
echo Installing Frontend Dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo Failed to install frontend dependencies
    pause
    exit /b 1
)

echo.
echo Setup completed successfully!
echo.
echo To run the application:
echo 1. Start MongoDB service
echo 2. Run: npm run seed (in backend folder to create sample data)
echo 3. Run: npm start (in backend folder)
echo 4. Run: npm start (in frontend folder)
echo.
echo Login credentials: admin / password123
pause