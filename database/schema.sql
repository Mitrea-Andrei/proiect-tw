CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS preparate (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  titlu VARCHAR(200) NOT NULL,
  gata BOOLEAN NOT NULL DEFAULT FALSE,
  prioritate ENUM('mica', 'medie', 'mare') NOT NULL DEFAULT 'medie',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_preparate_user
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_preparate_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii(id) ON DELETE SET NULL
);

-- Utilizatori demo, parola pentru amândoi: parola123 (hash bcrypt, cost 10)
INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Popescu', 'ana@restaurant.local',
   '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'),
  (2, 'Bogdan Ionescu', 'bogdan@restaurant.local',
   '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC');

INSERT INTO categorii (id, nume) VALUES
  (1, 'Aperitive'),
  (2, 'Fel principal'),
  (3, 'Desert');

-- Preparate diferite pentru fiecare utilizator, ca separarea datelor să se vadă
INSERT INTO preparate (user_id, categorie_id, titlu, gata, prioritate) VALUES
  (1, 2, 'Pizza Margherita', FALSE, 'mare'),
  (1, 2, 'Paste Carbonara', TRUE, 'medie'),
  (1, 3, 'Papanași cu smântână și dulceață', FALSE, 'mica'),
  (2, 1, 'Bruschete cu roșii și busuioc', FALSE, 'mare'),
  (2, NULL, 'Preparat special al bucătarului', FALSE, 'medie');