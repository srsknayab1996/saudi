@echo off
echo.
echo ================================
echo Saudi Cybersecurity Workforce
echo    Optimization Web Server
echo ================================
echo.
echo Starting Flask web server...
echo.
echo Web Interface: http://localhost:5000
echo API Endpoints:
echo   - http://localhost:5000/api/optimization/real-world-strategies
echo   - http://localhost:5000/api/optimization/mathematical
echo.
echo Press Ctrl+C to stop the server
echo.

cd /d "%~dp0"
python web_server.py

pause