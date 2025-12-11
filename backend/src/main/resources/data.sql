-- ===================================
-- INSERINDO USUÁRIOS (SENHA: 123456)
-- ===================================
INSERT INTO USUARIO (nome, email, senha, avaliacao_media) VALUES
('Alice', 'alice@email.com', '$2a$10$e2Wmysh3EnNNTREGwlJ/IuPvx3TcKg4llZnM4LcQ5Rk6sZd3GSEjm', 4.5),
('Bruno', 'bruno@email.com', '$2a$10$e2Wmysh3EnNNTREGwlJ/IuPvx3TcKg4llZnM4LcQ5Rk6sZd3GSEjm', 4.0),
('Carla', 'carla@email.com', '$2a$10$e2Wmysh3EnNNTREGwlJ/IuPvx3TcKg4llZnM4LcQ5Rk6sZd3GSEjm', 5.0),
('Daniel', 'daniel@email.com', '$2a$10$e2Wmysh3EnNNTREGwlJ/IuPvx3TcKg4llZnM4LcQ5Rk6sZd3GSEjm', 3.8),
('Elisa', 'elisa@email.com', '$2a$10$e2Wmysh3EnNNTREGwlJ/IuPvx3TcKg4llZnM4LcQ5Rk6sZd3GSEjm', 4.2);

-- ===================================
-- INSERINDO PRODUTOS
-- ===================================
INSERT INTO TB_PRODUTOS (nome, descricao, categoria, condicao, status, foto, usuario_id, data_postagem) VALUES
('Geladeira Frost Free', 'Geladeira de 350L, em ótimo estado', 'ELETRODOMESTICOS', 'SEMINOVO', 'DISPONIVEL', 'uploads/geladeira.jpg', 1, CURRENT_TIMESTAMP),
('Smartphone X', 'Smartphone de última geração, 128GB', 'ELETRONICOS', 'NOVO', 'DISPONIVEL', 'uploads/smartphone.jpg', 2, CURRENT_TIMESTAMP),
('Sofá 3 lugares', 'Sofá em couro, pouco usado', 'MOVEIS', 'USADO', 'EM_NEGOCIACAO', 'uploads/sofa.jpg', 1, CURRENT_TIMESTAMP),
('Livro: Java para Iniciantes', 'Livro completo sobre Java', 'LIVROS', 'NOVO', 'DISPONIVEL', 'uploads/livro_java.jpg', 3, CURRENT_TIMESTAMP),
('Bicicleta Mountain Bike', 'Bicicleta aro 29, em ótimo estado', 'ESPORTE_E_LAZER', 'SEMINOVO', 'DISPONIVEL', 'uploads/bike.jpg', 2, CURRENT_TIMESTAMP),
('Tablet Z', 'Tablet 10", ótimo estado, 64GB', 'ELETRONICOS', 'USADO', 'DISPONIVEL', '/imagens/tablet.jpg', 4, CURRENT_TIMESTAMP),
('Cadeira Gamer', 'Cadeira confortável, preta', 'MOVEIS', 'SEMINOVO', 'DISPONIVEL', '/imagens/cadeira.jpg', 5, CURRENT_TIMESTAMP),
('Fone de Ouvido Bluetooth', 'Som estéreo, bateria 20h', 'ELETRONICOS', 'NOVO', 'DISPONIVEL', '/imagens/fone.jpg', 2, CURRENT_TIMESTAMP),
('Livro: Estruturas de Dados', 'Livro avançado de CS', 'LIVROS', 'USADO', 'DISPONIVEL', '/imagens/livro_ds.jpg', 4, CURRENT_TIMESTAMP),
('Patins Inline', 'Tamanho 38, pouco usado', 'ESPORTE_E_LAZER', 'USADO', 'DISPONIVEL', '/imagens/patins.jpg', 5, CURRENT_TIMESTAMP);

-- ===================================
-- INSERINDO NOTIFICAÇÕES
-- ===================================
INSERT INTO NOTIFICACAO (usuario_destino, mensagem, lida) VALUES
(1, 'Você recebeu uma nova proposta pelo seu produto Geladeira Frost Free', false),
(2, 'Seu produto Smartphone X foi marcado como em negociação', true),
(3, 'Você recebeu uma avaliação positiva do usuário Alice', false),
(1, 'Seu produto Geladeira Frost Free foi visualizado 10 vezes hoje', false),
(2, 'Você recebeu uma nova proposta pelo Smartphone X', false),
(3, 'Avaliação recebida: Usuário Bruno avaliou você com 5 estrelas', false),
(4, 'Seu produto Tablet Z foi marcado como em negociação', true),
(5, 'Você recebeu uma avaliação positiva do usuário Carla', false);
