CREATE DATABASE IF NOT EXISTS events DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE events;

-- User table
CREATE TABLE IF NOT EXISTS user (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    is_blocked BOOLEAN DEFAULT FALSE
);

-- Category table
CREATE TABLE IF NOT EXISTS category (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

-- Event table
CREATE TABLE IF NOT EXISTS event (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    event_date DATETIME NOT NULL,
    location VARCHAR(255) NOT NULL,
    image_url VARCHAR(5000),
    category_id INT,
    user_id INT,
    is_approved BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (category_id) REFERENCES category(id) ON DELETE SET NULL,
    FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE
);

-- Rating table
CREATE TABLE IF NOT EXISTS rating (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT,
    user_id INT,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    FOREIGN KEY (event_id) REFERENCES event(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE,
    UNIQUE (event_id, user_id)
);

INSERT INTO `user` 
(`id`, `username`, `password`, `email`, `role`, `is_blocked`) 
VALUES 
(NULL, 'admin', '$2b$10$sxxOVVI/HWfo2CQd93OxDOfBL8Nc9/jnPxMVG0YcYRXNIBtthSGTa', 'admin@domain.com', 'admin', '0');

INSERT INTO `user` 
(`id`, `username`, `password`, `email`, `role`, `is_blocked`) 
VALUES 
(NULL, 'user', '$2b$10$sxxOVVI/HWfo2CQd93OxDOfBL8Nc9/jnPxMVG0YcYRXNIBtthSGTa', 'user@domain.com', 'user', '0');
