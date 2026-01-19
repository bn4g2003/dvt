@echo off
setlocal
cd /d "%~dp0"

echo Dang khoi dong Database...
docker-compose up -d

echo.
echo Dang khoi dong cac dich vu...

:: 1. Chạy NER (Cổng 8000)
start "NER Service" cmd /k "cd NER && .\venv\Scripts\activate && python app.py"

:: 2. Chạy Backend
start "Backend Service" cmd /k "cd backend && npm run start:dev"

:: 3. Chạy Frontend
start "Frontend Service" cmd /k "cd frontend && npm run dev"

echo.
echo ===========================================
echo CAC DICH VU DANG DUOC KHOI DONG TRONG CAC CUA SO RIENG
echo - Database: Docker Container (Port 5432)
echo - NER: http://localhost:8000
echo - Backend: Check terminal
echo - Frontend: http://localhost:3000
echo ===========================================
