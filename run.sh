#!/bin/bash

echo "=== Iniciando BACKEND e FRONTEND ==="

# Rodar BACKEND em um terminal separado
gnome-terminal -- bash -c "cd backend && chmod +x mvnw && ./mvnw spring-boot:run; exec bash"

sleep 10

# Rodar FRONTEND em outro terminal
gnome-terminal -- bash -c "cd frontend && npm start; exec bash"

echo "Aplicação iniciada!"

