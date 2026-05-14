@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo === Планета Мебель — как на сдаче (собранный сайт) ===
where npm >nul 2>nul
if errorlevel 1 (
  echo Установите Node.js LTS: https://nodejs.org
  pause
  exit /b 1
)
if not exist "dist\index.html" (
  echo Сначала сборка: npm run build
  call npm run build
  if errorlevel 1 ( pause & exit /b 1 )
)
echo Откройте в браузере адрес из строки ниже (часто http://localhost:4173)
echo С другого ПК в той же Wi‑Fi: ваш IP:4173
echo Останов: Ctrl+C
echo.
call npm run preview
pause
