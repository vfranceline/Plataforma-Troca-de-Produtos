FROM ubuntu:22.04

# Instala Node.js 20
RUN apt-get update && \
    apt-get install -y curl gnupg && \
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && \
    apt-get install -y nodejs && \
    apt-get clean

RUN npm install -g @angular/cli

WORKDIR /angular

# Copia dependências e instala
COPY package.json package-lock.json ./
RUN npm install

# Copia o código fonte
COPY . .

EXPOSE 4200

# Inicia o servidor
CMD ["npm", "run", "start", "--", "--host", "0.0.0.0"]
