-- ===================================
-- INSERINDO USUÁRIOS (SENHA: 123456)
-- ===================================
INSERT INTO USUARIO (nome, email, senha, avaliacao_media, ativo, foto) VALUES
('Alice', 'alice@email.com', '$2a$10$e2Wmysh3EnNNTREGwlJ/IuPvx3TcKg4llZnM4LcQ5Rk6sZd3GSEjm', 0.0, true, '../uploads/gabrielle.jpeg'),
('Bruno', 'bruno@email.com', '$2a$10$e2Wmysh3EnNNTREGwlJ/IuPvx3TcKg4llZnM4LcQ5Rk6sZd3GSEjm', 0.0, true, '../uploads/kauan.JPG'),
('Carla', 'carla@email.com', '$2a$10$e2Wmysh3EnNNTREGwlJ/IuPvx3TcKg4llZnM4LcQ5Rk6sZd3GSEjm', 0.0, true, '../uploads/isabel.jpeg'),
('Daniel', 'daniel@email.com', '$2a$10$e2Wmysh3EnNNTREGwlJ/IuPvx3TcKg4llZnM4LcQ5Rk6sZd3GSEjm', 0.0, true, '../uploads/vitoria.jpeg'),
('Elisa', 'elisa@email.com', '$2a$10$e2Wmysh3EnNNTREGwlJ/IuPvx3TcKg4llZnM4LcQ5Rk6sZd3GSEjm', 0.0, true, '../uploads/cibele.jpeg');
-- ===================================
-- INSERINDO PRODUTOS
-- ===================================

INSERT INTO TB_PRODUTOS (nome, descricao, categoria, condicao, status, foto, usuario_id, data_postagem, ativo) VALUES
-- Alice
('Geladeira Frost Free', 'Geladeira de 350L em aço escovado, marca Consul, painel digital. Está gelando perfeitamente, vendendo apenas por motivo de mudança.', 'ELETRODOMESTICOS', 'SEMINOVO', 'DISPONIVEL', 'uploads/geladeira.jpg', 1, CURRENT_TIMESTAMP, true),
('Sofá 3 lugares', 'Sofá extremamente confortável em couro sintético marrom. Possui um pequeno arranhão no braço esquerdo, mas a estrutura está intacta.', 'MOVEIS', 'USADO', 'DISPONIVEL', 'uploads/sofa.jpg', 1, CURRENT_TIMESTAMP, true),
('Caderno Pontilhado Roxo', 'Caderno de capa dura na cor roxa vibrante, estilo Bullet Journal, papel pólen 90g. Nunca usado, ainda na embalagem plástica original.', 'LIVROS', 'NOVO', 'DISPONIVEL', 'uploads/caderno_roxo.jpeg', 1, CURRENT_TIMESTAMP, true),
('Aspirador de Pó Vertical', 'Aspirador 2 em 1 (pode usar como portátil), potência de 1000W. Acompanha bocal para cantos. Filtro HEPA lavável.', 'ELETRODOMESTICOS', 'SEMINOVO', 'DISPONIVEL', 'uploads/aspirador.png', 1, CURRENT_TIMESTAMP, true),
('Mesa de Cabeceira', 'Mesinha de canto estilo industrial, madeira e ferro. Ótima para colocar ao lado da cama ou do sofá. Design moderno.', 'MOVEIS', 'NOVO', 'DISPONIVEL', 'uploads/mesa_cabeceira.jpg', 1, CURRENT_TIMESTAMP, true),
('Liquidificador Turbo', 'Liquidificador com copo de vidro resistente, 12 velocidades e função pulsar. Ideal para sucos e vitaminas.', 'ELETRODOMESTICOS', 'USADO', 'DISPONIVEL', 'uploads/liquidificador.jpeg', 1, CURRENT_TIMESTAMP, true),

-- Bruno
('Smartphone X', 'Smartphone topo de linha, 128GB de armazenamento, câmera tripla com modo noturno. Acompanha caixa, carregador turbo e nota fiscal.', 'ELETRONICOS', 'NOVO', 'DISPONIVEL', 'uploads/smartphone.jpg', 2, CURRENT_TIMESTAMP, true),
('Bicicleta Mountain Bike', 'Bike aro 29 com freio a disco hidráulico e suspensão dianteira. Pneus novos, revisada recentemente na oficina especializada.', 'ESPORTE_E_LAZER', 'SEMINOVO', 'DISPONIVEL', 'uploads/bike.jpg', 2, CURRENT_TIMESTAMP, true),
('Fone de Ouvido Bluetooth', 'Fone over-ear com cancelamento de ruído ativo (ANC). Bateria dura cerca de 20h. Qualidade de som de estúdio, graves potentes.', 'ELETRONICOS', 'NOVO', 'DISPONIVEL', 'uploads/fone.jpg', 2, CURRENT_TIMESTAMP, true),
('Kinect Xbox 360', 'Sensor Kinect original para Xbox 360. Acompanha cabos e adaptador. Funcionando 100%, lente sem riscos. Diversão garantida para a família.', 'ELETRONICOS', 'USADO', 'DISPONIVEL', 'uploads/kinect.jpeg', 2, CURRENT_TIMESTAMP, true),
('Monitor 24 Polegadas', 'Monitor Full HD, taxa de atualização de 75Hz. Ideal para home office ou jogos casuais. Tela sem dead pixels ou arranhões.', 'ELETRONICOS', 'SEMINOVO', 'DISPONIVEL', 'uploads/monitor.png', 2, CURRENT_TIMESTAMP, true),
('Mochila de Camping 50L', 'Mochila cargueira impermeável, diversas divisórias e suporte ergonômico para as costas. Usada apenas duas vezes.', 'ESPORTE_E_LAZER', 'USADO', 'DISPONIVEL', 'uploads/mochila_camping.jpeg', 2, CURRENT_TIMESTAMP, true),

-- Carla
('Livro: Java para Iniciantes', 'Guia completo para quem quer começar a programar. Aborda desde lógica básica até orientação a objetos. Sem rasuras ou grifos.', 'LIVROS', 'NOVO', 'DISPONIVEL', 'uploads/livro_java.jpg', 3, CURRENT_TIMESTAMP, true),
('Chaveiro da Cabeça do Bill', 'Chaveiro exclusivo artesanal no formato da cabeça do robô Bill Estranho. Impresso em impressora 3d. Item de colecionador.', 'COLECIONAVEIS', 'NOVO', 'DISPONIVEL', 'uploads/bill.jpeg', 3, CURRENT_TIMESTAMP, true),
('Jogo Twister', 'O clássico jogo Twister que desafia o equilíbrio. A caixa está um pouco desgastada nos cantos, mas o tapete e a roleta estão perfeitos.', 'JOGOS', 'USADO', 'DISPONIVEL', 'uploads/twister.jpeg', 3, CURRENT_TIMESTAMP, true),
('Cafeteira Expresso', 'Cafeteira de cápsulas automática, prepara cafés expressos e bebidas cremosas. Compacta e moderna, 110v.', 'ELETRODOMESTICOS', 'SEMINOVO', 'DISPONIVEL', 'uploads/cafeteira.png', 3, CURRENT_TIMESTAMP, true),
('Violão Acústico Yamaha', 'Violão com cordas de nylon, som macio e encorpado. Possui algumas marcas de uso no corpo, mas a sonoridade está excelente.', 'INSTRUMENTOS_MUSICAIS', 'USADO', 'DISPONIVEL', 'uploads/violao.jpeg', 3, CURRENT_TIMESTAMP, true),

-- Daniel
('Tablet Z', 'Tablet de 10 polegadas, 64GB, cor prata. Tela retina impecável, ótimo para leitura de PDFs e vídeos. Bateria de longa duração.', 'ELETRONICOS', 'USADO', 'DISPONIVEL', 'uploads/tablet.jpg', 4, CURRENT_TIMESTAMP, true),
('Livro: Estruturas de Dados', 'Livro acadêmico essencial para Ciência da Computação. Capa dura, edição atualizada. Contém exercícios resolvidos no final.', 'LIVROS', 'USADO', 'DISPONIVEL', 'uploads/livro_ds.jpg', 4, CURRENT_TIMESTAMP, true),
('Pelúcia de Vaquinha', 'Bichinho de pelúcia de vaquinha malhada, super fofa, material antialérgico e enchimento macio. Tamanho aprox. 30cm.', 'JOGOS', 'SEMINOVO', 'DISPONIVEL', 'uploads/pelucia_vaca.jpg', 4, CURRENT_TIMESTAMP, true),
('Teclado Mecânico RGB', 'Teclado switch blue com iluminação RGB personalizável. Todas as teclas funcionando, clique satisfatório para digitação.', 'ELETRONICOS', 'USADO', 'DISPONIVEL', 'uploads/teclado_mec.jpeg', 4, CURRENT_TIMESTAMP, true),
('Webcam Full HD', 'Webcam com microfone integrado e foco automático. Perfeita para reuniões online ou streaming. Conexão USB plug and play.', 'ELETRONICOS', 'NOVO', 'DISPONIVEL', 'uploads/webcam.jpg', 4, CURRENT_TIMESTAMP, true),
('Coleção Mangá Naruto', 'Volumes 1 ao 10 do mangá Naruto. Lido apenas uma vez e mantido em prateleira. Papel em bom estado de conservação.', 'LIVROS', 'SEMINOVO', 'DISPONIVEL', 'uploads/mangas.jpeg', 4, CURRENT_TIMESTAMP, true),

-- Elisa
('Cadeira Gamer', 'Cadeira ergonômica preta com detalhes em vermelho. Ajuste de altura e inclinação. Muito confortável para longas horas de uso.', 'MOVEIS', 'SEMINOVO', 'DISPONIVEL', 'uploads/cadeira.jpg', 5, CURRENT_TIMESTAMP, true),
('Patins Inline', 'Patins tamanho 38, rodas de silicone ideais para asfalto. Travas de segurança firmes. Pouco usado, apenas marcas superficiais.', 'ESPORTE_E_LAZER', 'USADO', 'DISPONIVEL', 'uploads/patins.jpg', 5, CURRENT_TIMESTAMP, true),
('Secador de Cabelo', 'Secador profissional com motor potente de 2000W e emissão de íons. Cabo longo de 3 metros. Voltagem 220v.', 'BELEZA_E_SAUDE', 'NOVO', 'DISPONIVEL', 'uploads/secador.jpeg', 5, CURRENT_TIMESTAMP, true),
('Ring Light de Mesa', 'Anel de luz LED com tripé de mesa e suporte para celular. 3 temperaturas de cor (frio, morno, quente). Alimentação USB.', 'MOVEIS', 'SEMINOVO', 'DISPONIVEL', 'uploads/ringlight.jpg', 5, CURRENT_TIMESTAMP, true),
('Tapete de Yoga', 'Tapete em TPE ecológico, antiderrapante e com 6mm de espessura. Cor roxa. Acompanha alça para transporte.', 'ESPORTE_E_LAZER', 'NOVO', 'DISPONIVEL', 'uploads/yoga_mat.png', 5, CURRENT_TIMESTAMP, true);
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
