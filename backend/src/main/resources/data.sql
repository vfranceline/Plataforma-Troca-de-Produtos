-- ===================================
-- INSERINDO USUÁRIOS (SENHA: 123456)
-- ===================================
INSERT INTO USUARIO (nome, email, senha, avaliacao_media, ativo) VALUES
('Alice', 'alice@email.com', '$2a$10$e2Wmysh3EnNNTREGwlJ/IuPvx3TcKg4llZnM4LcQ5Rk6sZd3GSEjm', 0.0, true),
('Bruno', 'bruno@email.com', '$2a$10$e2Wmysh3EnNNTREGwlJ/IuPvx3TcKg4llZnM4LcQ5Rk6sZd3GSEjm', 0.0, true),
('Carla', 'carla@email.com', '$2a$10$e2Wmysh3EnNNTREGwlJ/IuPvx3TcKg4llZnM4LcQ5Rk6sZd3GSEjm', 0.0, true),
('Daniel', 'daniel@email.com', '$2a$10$e2Wmysh3EnNNTREGwlJ/IuPvx3TcKg4llZnM4LcQ5Rk6sZd3GSEjm', 0.0, true),
('Elisa', 'elisa@email.com', '$2a$10$e2Wmysh3EnNNTREGwlJ/IuPvx3TcKg4llZnM4LcQ5Rk6sZd3GSEjm', 0.0, true);

-- ===================================
-- INSERINDO PRODUTOS
-- ===================================
-- ativo setado como true
INSERT INTO TB_PRODUTOS (nome, descricao, categoria, condicao, status, foto, usuario_id, data_postagem, ativo) VALUES
('Geladeira Frost Free', 'Geladeira de 350L, em ótimo estado', 'ELETRODOMESTICOS', 'SEMINOVO', 'DISPONIVEL', 'uploads/geladeira.jpg', 1, CURRENT_TIMESTAMP, true),
('Smartphone X', 'Smartphone de última geração, 128GB', 'ELETRONICOS', 'NOVO', 'DISPONIVEL', 'uploads/smartphone.jpg', 2, CURRENT_TIMESTAMP, true),
('Sofá 3 lugares', 'Sofá em couro, pouco usado', 'MOVEIS', 'USADO', 'DISPONIVEL', 'uploads/sofa.jpg', 1, CURRENT_TIMESTAMP, true),
('Livro: Java para Iniciantes', 'Livro completo sobre Java', 'LIVROS', 'NOVO', 'DISPONIVEL', 'uploads/livro_java.jpg', 3, CURRENT_TIMESTAMP, true),
('Bicicleta Mountain Bike', 'Bicicleta aro 29, em ótimo estado', 'ESPORTE_E_LAZER', 'SEMINOVO', 'DISPONIVEL', 'uploads/bike.jpg', 2, CURRENT_TIMESTAMP, true),
('Tablet Z', 'Tablet 10", ótimo estado, 64GB', 'ELETRONICOS', 'USADO', 'DISPONIVEL', 'uploads/tablet.jpg', 4, CURRENT_TIMESTAMP, true),
('Cadeira Gamer', 'Cadeira confortável, preta', 'MOVEIS', 'SEMINOVO', 'DISPONIVEL', 'uploads/cadeira.jpg', 5, CURRENT_TIMESTAMP, true),
('Fone de Ouvido Bluetooth', 'Som estéreo, bateria 20h', 'ELETRONICOS', 'NOVO', 'DISPONIVEL', 'uploads/fone.jpg', 2, CURRENT_TIMESTAMP, true),
('Livro: Estruturas de Dados', 'Livro avançado de CS', 'LIVROS', 'USADO', 'DISPONIVEL', 'uploads/livro_ds.jpg', 4, CURRENT_TIMESTAMP, true),
('Patins Inline', 'Tamanho 38, pouco usado', 'ESPORTE_E_LAZER', 'USADO', 'DISPONIVEL', 'uploads/patins.jpg', 5, CURRENT_TIMESTAMP, true);

-- ===================================
-- INSERINDO NOTIFICAÇÕES
-- ===================================
-- INSERT INTO NOTIFICACAO (usuario_destino, mensagem, lida, data_expiracao) VALUES
-- (1, 'Você recebeu uma nova proposta pelo seu produto Geladeira Frost Free', false, '2025-12-11T23:59:59'),
-- (2, 'Seu produto Smartphone X foi marcado como em negociação', true, NULL),
-- (3, 'Você recebeu uma avaliação positiva do usuário Alice', false, NULL),
-- (1, 'Seu produto Geladeira Frost Free foi visualizado 10 vezes hoje', false, NULL),
-- (2, 'Você recebeu uma nova proposta pelo Smartphone X', false, '2025-12-16T23:59:59'),
-- (3, 'Avaliação recebida: Usuário Bruno avaliou você com 5 estrelas', false, NULL),
-- (4, 'Seu produto Tablet Z foi marcado como em negociação', true, NULL),
-- (5, 'Você recebeu uma avaliação positiva do usuário Carla', false, NULL);
