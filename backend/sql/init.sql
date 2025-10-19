CREATE DATABASE IF NOT EXISTS ari CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ari;

CREATE TABLE IF NOT EXISTS expenses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  description VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  incurred_at DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO expenses (description, category, amount, incurred_at) VALUES
  ('Flight to client site', 'Travel', 420.50, '2024-04-12'),
  ('Hotel stay', 'Lodging', 310.00, '2024-04-13'),
  ('Team dinner', 'Meals', 185.75, '2024-04-13');
