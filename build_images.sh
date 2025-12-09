#!/bin/bash

echo "iniciando construção das imagens"

docker compose build --no-cache

echo "imagens construidas"