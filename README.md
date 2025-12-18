# Plataforma de Troca de Produtos  
*(sistema de cadastro e troca de itens entre usuários)*

## Requisitos Funcionais
- Cadastro de produtos com foto, descrição, categoria e condição (Novo, Seminovo, Usado)  
- Cadastro e autenticação de usuários  
- Listagem de produtos disponíveis para troca  
- Sistema de busca por categoria e palavra-chave  
- Criação de proposta de troca (produto A por produto B)  
- Visualização de propostas recebidas  
- Aceitar ou recusar propostas  
- Atualização automática do status dos produtos (Disponível, Em negociação, Trocado)  
- Histórico de trocas realizadas  
- Avaliação dos usuários após troca concluída  
- Visualização de perfil com histórico de trocas  
- Sistema de favoritos para produtos de interesse  

## Requisitos Não Funcionais
- Propostas devem ser processadas com confirmação de ambas as partes  
- Validação de produtos (não permitir troca de produtos já trocados)  
- Interface visual clara mostrando status das negociações  
- Sistema de notificação de novas propostas  
- Fotos devem ter tamanho máximo de 2MB  
- Avaliações devem ser de 1 a 5 estrelas  
- Responsividade em todos os dispositivos  
- Transações devem ser atômicas (ou ambos os produtos mudam de status, ou nenhum)  

---

# Requisitos Técnicos

## 1. Arquitetura MVC
- Estrutura MVC obrigatória, com as três camadas (Model, View e Controller) claramente separadas e organizadas em pacotes/diretórios distintos.

## 2. Persistência de Dados
- Utilização de no mínimo um banco de dados em memória (H2, HSQLDB ou similar) com JPA/Hibernate para mapeamento objeto-relacional ou qualquer outro banco relacional como exemplo MariaDB, MySQL, SQL Server, Oracle.  
- Implementação de relacionamentos entre entidades quando aplicável (@OneToMany, @ManyToOne, @ManyToMany).  
- Carga de dados iniciais para testes (mínimo de 5 registros por entidade principal).  

## 3. Operações CRUD
- Implementação completa de CRUD (Create, Read, Update, Delete) para no mínimo duas entidades principais do sistema.  
- Criação de endpoints REST no backend seguindo o padrão RESTful.  
- Integração completa entre frontend e backend para todas as operações.  

## 4. Camada de Controle
- Implementação de Controllers REST no backend responsáveis por receber requisições HTTP e delegar para a camada de Service.  
- Criação de Services contendo toda a lógica de negócio da aplicação.  
- Utilização de Repositories apenas para acesso aos dados.  
- No frontend, implementação de Services Angular ou qualquer outro framework de sua preferência para comunicação com o backend via HTTP.  

## 5. Interface Visual Web
- Desenvolvimento de interface web utilizando Angular ou qualquer outro framework de sua preferência com navegação entre páginas através de rotas.  
- Criação de formulários reativos (Reactive Forms) para cadastro e edição de dados.  
- Interface responsiva que se adapte a diferentes tamanhos de tela (mobile, tablet e desktop).  
- Utilização de framework CSS (Bootstrap, Angular Material ou Tailwind CSS) ou do framework de sua escolha.  
- Feedback visual para todas as ações do usuário (loading, mensagens de sucesso e erro).  

## 6. Validação e Tratamento de Erros
- Validação de campos obrigatórios e formato de dados tanto no frontend (experiência do usuário) quanto no backend (segurança).  
- Utilização de Bean Validation no backend (@NotNull, @Size, @Min, @Email, etc.).  
- Implementação de Exception Handler global no backend para tratamento centralizado de erros.  
- Mensagens de erro claras e em português exibidas ao usuário.  
- Tratamento adequado de erros HTTP com códigos de status apropriados (200, 201, 400, 404, 500).  
- Prevenção de submissão de formulários inválidos no frontend com indicadores visuais nos campos com erro.  
