#!/bin/bash

# Script de inicialização rápida para Media Player Bot
echo "🎵 Iniciando Media Player Bot..."
echo "📱 Aplicação Electron.js"
echo ""

# Verificar se as dependências estão instaladas
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências..."
    npm install
fi

# Iniciar a aplicação
echo "🚀 Iniciando aplicação..."
npm start
