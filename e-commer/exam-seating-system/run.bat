@echo off
echo Starting Exam Seating Arrangement System...

echo Starting Backend Server...
start "Backend Server" cmd /k "cd /d \"%~dp0backend\" && npm start"

timeout /t 3 /nobreak > nul

echo Starting Frontend Application...
start "Frontend App" cmd /k "cd /d \"%~dp0frontend\" && npm start"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Login credentials: admin / password123
pause