#!/bin/bash

echo "=========================================="
echo "  Instalando dependências do projeto"
echo "=========================================="

# ------------------------------
# 1. Ferramentas essenciais
# ------------------------------
echo ">> Verificando instalação de ferramentas básicas..."

sudo apt update -y

# curl
if ! command -v curl >/dev/null 2>&1; then
    echo "Instalando curl..."
    sudo apt install -y curl
fi

# git
if ! command -v git >/dev/null 2>&1; then
    echo "Instalando git..."
    sudo apt install -y git
fi

# unzip
if ! command -v unzip >/dev/null 2>&1; then
    echo "Instalando unzip..."
    sudo apt install -y unzip
fi

echo "Ferramentas básicas instaladas com sucesso!"
echo


# ------------------------------
# 2. Garantir Node.js >= 18.x
# ------------------------------
echo ">> Verificando Node.js..."

NODE_OK=false
if command -v node >/dev/null 2>&1; then
    NODE_VERSION=$(node -v | sed 's/v//')
    NODE_MAJOR=${NODE_VERSION%%.*}

    if [ "$NODE_MAJOR" -ge 18 ]; then
        echo "Node.js versão $NODE_VERSION já instalada. OK!"
        NODE_OK=true
    fi
fi

if [ "$NODE_OK" = false ]; then
    echo "Node.js 18+ não encontrado! Instalando via NodeSource..."

    curl -fsSL https://deb.nodesource.com/setup_18.x -o nodesource_setup.sh
    sudo bash nodesource_setup.sh
    sudo apt install -y nodejs

    echo "Node instalado. Versão: $(node -v)"
fi

echo "NPM versão: $(npm -v)"
echo


# ------------------------------
# 3. Garantir Java 17 (Spring Boot exige 17+)
# ------------------------------
echo ">> Verificando Java..."

JAVA_OK=false
if command -v java >/dev/null 2>&1; then
    JAVA_VERSION=$(java -version 2>&1 | awk -F[\".] '/version/ {print $2}')
    if [ "$JAVA_VERSION" -ge 17 ]; then
        echo "Java versão adequada detectada. OK!"
        JAVA_OK=true
    fi
fi

if [ "$JAVA_OK" = false ]; then
    echo "Java 17 não encontrado! Instalando OpenJDK 17..."
    sudo apt install -y openjdk-17-jdk
fi

echo "Java instalado. Versão:"
java -version
echo


# ------------------------------
# 4. Backend - Instalar dependências Maven
# ------------------------------
echo "=========================================="
echo "  Instalando dependências BACKEND"
echo "=========================================="

cd backend || { echo "ERRO: pasta backend não encontrada"; exit 1; }

chmod +x mvnw

./mvnw -q dependency:resolve
./mvnw -q dependency:resolve-plugins

echo "Backend OK!"
cd ..
echo


# ------------------------------
# 5. Frontend - Instalar dependências
# ------------------------------
echo "=========================================="
echo "  Instalando dependências FRONTEND"
echo "=========================================="

cd frontend || { echo "ERRO: pasta frontend não encontrada"; exit 1; }

npm install --silent

echo "Frontend OK!"
cd ..
echo


# ------------------------------
# 6. Finalização
# ------------------------------
echo "=========================================="
echo "  Tudo instalado com sucesso!"
echo "=========================================="
echo "Você pode agora rodar:"
echo "  ./run_backend.sh"
echo "  ./run_frontend.sh"
echo "  ./run_all.sh"
echo "=========================================="

