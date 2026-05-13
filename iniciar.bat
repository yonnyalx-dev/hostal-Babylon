@echo off
chcp 65001 >nul
cd /d "%~dp0"

set "NPM_CMD="
if exist "%ProgramFiles%\nodejs\npm.cmd" set "NPM_CMD=%ProgramFiles%\nodejs\npm.cmd"
if not defined NPM_CMD if exist "%ProgramFiles(x86)%\nodejs\npm.cmd" set "NPM_CMD=%ProgramFiles(x86)%\nodejs\npm.cmd"
if not defined NPM_CMD (
  where npm.cmd >nul 2>&1 && for /f "delims=" %%A in ('where npm.cmd') do set "NPM_CMD=%%A" & goto haveNpm
  where npm >nul 2>&1 && for /f "delims=" %%A in ('where npm') do set "NPM_CMD=%%A" & goto haveNpm
  echo.
  echo No se encontro npm. Instala Node.js LTS desde https://nodejs.org
  echo.
  pause
  exit /b 1
)
:haveNpm

if not exist "node_modules\" (
  echo Instalando dependencias...
  call "%NPM_CMD%" install
  if errorlevel 1 (
    echo Fallo npm install.
    pause
    exit /b 1
  )
)

echo.
echo IMPORTANTE: deja esta ventana ABIERTA. Si la cierras, el sitio deja de funcionar.
echo.
echo Prueba en Firefox primero:
echo   http://localhost:5173/
echo Si no carga, prueba:
echo   http://127.0.0.1:5173/
echo.
echo Si la consola muestra OTRO puerto (ej. 5174), usa esa URL exacta.
echo Rutas: /   /reserva/HB29481   /validar/HB29481
echo.
call "%NPM_CMD%" run dev
echo.
echo El servidor se detuvo. Revisa mensajes de error arriba.
pause
