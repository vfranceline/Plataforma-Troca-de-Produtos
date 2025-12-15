FROM node:24-alpine
RUN npm install -g @angular/cli@19 #pra corrigir erro de notificacoes

WORKDIR /app

# Copia dependências e instala
COPY package.json package-lock.json ./
RUN npm install

# Copia o código fonte
COPY . .

EXPOSE 4200

# Inicia o servidor
CMD ["ng", "serve", "--host", "0.0.0.0", "--disable-host-check"]
