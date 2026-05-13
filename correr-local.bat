@echo off
chcp 65001 >nul
cd /d "%~dp0"

REM Evita depender de npm.ps1 (PowerShell / politica de ejecucion)
set "NPM_CMD="
if exist "%ProgramFiles%\nodejs\npm.cmd" set "NPM_CMD=%ProgramFiles%\nodejs\npm.cmd"
if not defined NPM_CMD if exist "%ProgramFiles(x86)%\nodejs\npm.cmd" set "NPM_CMD=%ProgramFiles(x86)%\nodejs\npm.cmd"

if not defined NPM_CMD (
  where npm.cmd >nul 2>&1 && for /f "delims=" %%A in ('where npm.cmd') do set "NPM_CMD=%%A" & goto haveNpm
  where npm >nul 2>&1 && for /f "delims=" %%A in ('where npm') do set "NPM_CMD=%%A" & goto haveNpm
  echo No se encontro npm. Instala Node.js desde https://nodejs.org y reinicia el PC.
  pause
  exit /b 1
)
:haveNpm

if not exist "node_modules\vite\bin\vite.js" (
  echo Instalando dependencias...
  call "%NPM_CMD%" install
  if errorlevel 1 (
    echo Fallo npm install.
    pause
    exit /b 1
  )
)

set "NODE_EXE="
if exist "%ProgramFiles%\nodejs\node.exe" set "NODE_EXE=%ProgramFiles%\nodejs\node.exe"
if not defined NODE_EXE if exist "%ProgramFiles(x86)%\nodejs\node.exe" set "NODE_EXE=%ProgramFiles(x86)%\nodejs\node.exe"
if not defined NODE_EXE for /f "delims=" %%N in ('where node 2^>nul') do set "NODE_EXE=%%N" & goto haveNode
:haveNode

if not defined NODE_EXE (
  echo No se encontro node.exe.
  pause
  exit /b 1
)

echo.
echo IMPORTANTE: deja esta ventana ABIERTA mientras uses el sitio.
echo.
echo Abre en Firefox:
echo   http://localhost:5173/
echo Respaldo:
echo   http://127.0.0.1:5173/
echo.
echo Si ves otro puerto en la linea "Local:", usa ese.
echo.
"%NODE_EXE%" "%~dp0node_modules\vite\bin\vite.js"
echo.
echo Servidor detenido. Si hubo error, copia el texto de arriba.
pause
