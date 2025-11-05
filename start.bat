@echo off
echo Starting Buy & Sell Application...
echo.
echo This will start both backend and frontend servers.
echo Backend will run on http://localhost:5000
echo Frontend will run on http://localhost:3000
echo.
echo Make sure MongoDB is running on your system!
echo.
pause

start "Backend Server" cmd /k "cd backend && npm install && npm run dev"
timeout /t 5 /nobreak > nul
start "Frontend Server" cmd /k "cd frontend && npm install && npm start"

echo.
echo Both servers are starting...
echo Check the opened terminal windows for details.
echo.
pause