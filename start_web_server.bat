@echo off
echo.
echo ================================
echo Saudi Cybersecurity Workforce
echo    Optimization Web Interface
echo ================================
echo.
echo Starting web server...
echo.
echo Web Interface: http://localhost:8080
echo.
echo Press Ctrl+C to stop the server
echo.

cd /d "%~dp0"
python html_server.py

pause