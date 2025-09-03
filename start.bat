@echo off
chcp 65001 >nul
echo 🎵 Iniciando Media Player Bot...
echo 📱 Aplicação Electron.js
echo.

REM Verificar se as dependências estão instaladas
if not exist "node_modules" (
    echo 📦 Instalando dependências...
    npm install
)

REM Iniciar a aplicação
echo 🚀 Iniciando aplicação...
npm start

pause
