@echo off
setlocal
cd /d "%~dp0"

echo [1/4] Khoi dong Database (Docker)...
docker-compose up -d

echo.
echo [2/4] Cai dat NER (Python)...
cd NER
if not exist venv (
    echo Dang tao moi truong ao...
    python -m venv venv
)
call venv\Scripts\activate
pip install -r requirements.txt
cd ..

echo.
echo [3/4] Cai dat Backend (Node.js)...
cd backend
npm install
cd ..

echo.
echo [4/4] Cai dat Frontend (Node.js)...
cd frontend
npm install
cd ..

echo.
echo ===========================================
echo DA CAI DAT XONG TAT CA THU VIEN VA DATABASE!
echo ===========================================
pause
