@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo === Планета Мебель — режим разработки ===
where npm >nul 2>nul
if errorlevel 1 (
  echo Не найден npm. Установите Node.js LTS: https://nodejs.org
  pause
  exit /b 1
)
echo Запуск: http://localhost:5173
echo Останов: Ctrl+C
echo.
call npm run dev
pause
