#!/bin/bash
# Quick Start Script para Minha Biblioteca

echo "📚 Instalando Minha Biblioteca Pessoal..."
echo ""

# Verifica se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado!"
    echo "🔗 Baixe em: https://nodejs.org/ (versão LTS recomendada)"
    exit 1
fi

echo "✅ Node.js encontrado: $(node --version)"
echo "✅ npm encontrado: $(npm --version)"
echo ""

# Instala dependências
echo "📦 Instalando dependências..."
npm install

echo ""
echo "✅ Instalação concluída!"
echo ""
echo "🚀 Para iniciar o servidor de desenvolvimento:"
echo "   npm run dev"
echo ""
echo "🏗️  Para compilar para produção:"
echo "   npm run build"
echo ""
