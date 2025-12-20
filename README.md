# Plataforma de Troca de Produtos

> Uma solução FullStack para promover a economia circular através da troca inteligente de itens entre usuários.

A plataforma permite que usuários cadastrem produtos com fotos e descrições para realizar propostas de troca direta ("Item A por Item B"). O sistema gere todo o ciclo de vida da negociação, garantindo que as transações sejam atómicas — ou ambos os produtos mudam de status, ou nenhum.

---

## Tecnologias e Requisitos

### Stack Técnica

* **Backend:** Java 21 com Spring Boot 3.5.
* **Segurança:** Spring Security com autenticação via JWT (JSON Web Token).
* **Base de Dados:** MySQL (Produção/Docker) e H2 (Desenvolvimento/Memória).
* **Frontend:** Angular 19 com Angular Material e formulários reativos.
* **Infraestrutura:** Docker e Docker Compose.

### Pré-requisitos

* Java 21 ou superior.
* Node.js 24 e npm.
* Docker (opcional para execução via contêiner).

---

## Como Executar o Projeto

### 1. Instalação de Dependências

Utilize o script de automatização para configurar o ambiente (Java, Node e dependências dos projetos):

```bash
chmod +x install_dependencies.sh
./install_dependencies.sh

```

### 2. Iniciar a Aplicação

Existem duas formas principais de rodar o projeto:

**Via Docker (Ambiente Completo)**:
Este comando sobe o MySQL, o Backend e o Frontend simultaneamente.

```bash
chmod +x build_images.sh
./build_images.sh

```

```bash
chmod +x app.sh
./app.sh

```

Acesse em: `http://localhost:4200`.

**Via Terminais Separados (Modo Dev)**:

```bash
chmod +x run.sh
./run.sh

```

---

## Arquitetura

O projeto segue o padrão **MVC (Model-View-Controller)** de forma obrigatória:

* **Model:** Camada de persistência com JPA/Hibernate e relacionamentos complexos.
* **View:** Interface Web SPA (Single Page Application) responsiva.
* **Controller:** Endpoints RESTful que delegam a lógica para a camada de Service.
* **Service:** Concentra toda a lógica de negócio e validações da aplicação.

---

## Roadmap de Evolução Individual

Este repositório é um fork do projeto original e será expandido individualmente com as seguintes funcionalidades planejadas:

* **Dashboards Administrativos:** Painel de controle com métricas de trocas e crescimento de utilizadores.
* **Troca com "Volta" (Saldo):** Lógica para propostas que incluam compensação financeira entre itens de valores diferentes.
* **Chat em Tempo Real:** Comunicação direta para combinar detalhes da troca.
* **Reputação Detalhada:** Sistema de selos e histórico avançado de avaliações de utilizadores.

---

## Créditos e Contribuições

### Projeto Base (Desenvolvimento em Grupo)

A estrutura inicial e os requisitos base foram desenvolvidos coletivamente por:

* **Cibele Vale** ([https://github.com/cibelevs])
* **Isabel Costa** ([https://github.com/zabeldsc])
* **Gabrielle Carvalho** ([https://github.com/gabrielle-carvalho])
* **Kauan Boaventura** ([https://github.com/BoaventuraK])
* **Vitoria Matos** ([https://github.com/vfranceline])

### Evolução Individual

As novas implementações listadas no **Roadmap** e as refatorações de infraestrutura (como os scripts de deploy e configurações Docker) são de minha autoria exclusiva neste fork.
