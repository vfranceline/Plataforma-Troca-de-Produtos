#!/bin/bash

echo "=========================================="
echo "  Instalando dependências do projeto"
echo "=========================================="

# ------------------------------
# 1. Ferramentas essenciais
# ------------------------------
echo ">> Verificando instalação de ferramentas básicas..."

sudo apt update -y && sudo apt install -y curl git unzip

echo ">> Verificando Node.js 24..."
if ! command -v node &> /dev/null || [[ $(node -v | cut -d. -f1 | tr -d 'v') -lt 24 ]]; then
    echo "Instalando Node 24..."
    curl -fsSL https://deb.nodesource.com/setup_24.x -o nodesource_setup.sh
    sudo bash nodesource_setup.sh
    sudo apt install -y nodejs
else
    echo "Node 24+ já instalado."
fi

echo ">> Verificando Java 21..."
if ! command -v java &> /dev/null || [[ $(java -version 2>&1 | head -n1 | awk -F '"' '{print $2}' | cut -d. -f1) -lt 21 ]]; then
    echo "Instalando Java 21..."
    sudo apt install -y openjdk-21-jdk
else
    echo "Java 21+ já instalado."
fi

echo ">> Instalando dependências do Backend..."
cd backend && chmod +x mvnw && ./mvnw -q dependency:resolve && cd ..

echo ">> Instalando dependências do Frontend..."
cd frontend && npm install --silent && sudo npm install -g @angular/cli@19 && cd ..

echo "=== Tudo pronto! ==="
