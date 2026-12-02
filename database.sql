CREATE DATABASE IF NOT EXISTS sistema_ocorrencias;
USE sistema_ocorrencias;

CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    tipo ENUM('professor','coordenacao','direcao') NOT NULL
);

CREATE TABLE IF NOT EXISTS ocorrencias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    aluno VARCHAR(100) NOT NULL,
    turma VARCHAR(50) NOT NULL,
    descricao TEXT NOT NULL,
    data_ocorrencia DATE NOT NULL,
    professor_id INT,
    status ENUM('pendente','em_analise','resolvida') DEFAULT 'pendente',
    FOREIGN KEY (professor_id) REFERENCES usuarios(id)
);

-- usuário teste: email admin@escola.com senha 123456
INSERT INTO usuarios (nome, email, senha, tipo) VALUES ('Admin', 'admin@escola.com', '$2a$10$8sN5a7b6k2j1m9p0q1r2sO9t8u7v6w5x4y3z2a1b0c9d8e7f6g5h4i', 'direcao');