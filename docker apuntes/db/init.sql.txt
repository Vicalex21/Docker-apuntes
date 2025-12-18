CREATE DATABASE IF NOT EXISTS appdb;
USE appdb;

CREATE TABLE IF NOT EXISTS personas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100),
  cargo VARCHAR(100)
);

INSERT INTO personas (nombre, cargo) VALUES
('Juan Perez', 'Administrador'),
('Juan Lopez', 'Admin'),
('Juan Martinez', 'Administra');
