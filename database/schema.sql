SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS restaurant
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE restaurant;

DROP TABLE IF EXISTS preparate;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE preparate (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  gata BOOLEAN NOT NULL DEFAULT FALSE,
  prioritate ENUM('mica', 'medie', 'mare') NOT NULL DEFAULT 'medie',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_preparate_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_preparate_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_preparate_user (user_id)
);

INSERT INTO categorii (nume) VALUES ('Aperitive'), ('Fel principal'), ('Desert');

INSERT INTO users (id, nume, email, parola_hash)
VALUES (1, 'Utilizator Demo', 'demo@restaurant.local', 'not-set-until-s11');

INSERT INTO preparate (user_id, categorie_id, titlu, gata, prioritate) VALUES
  (1, 2, 'Pizza Margherita', FALSE, 'mare'),
  (1, 2, 'Paste Carbonara', TRUE, 'medie'),
  (1, 3, 'Papanași cu smântână și dulceață', FALSE, 'mica'),
  (1, NULL, 'Preparat fără categorie', FALSE, 'medie');