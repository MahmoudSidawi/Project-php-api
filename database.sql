CREATE DATABASE IF NOT EXISTS restaurant CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE restaurant;

CREATE TABLE IF NOT EXISTS users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('super_admin', 'owner') NOT NULL
);

CREATE TABLE IF NOT EXISTS restaurants (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    owner_id INT UNSIGNED NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    is_published TINYINT(1) NOT NULL DEFAULT 0,
    FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS categories (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    restaurant_id INT UNSIGNED NOT NULL,
    name VARCHAR(255) NOT NULL,
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS products (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    category_id INT UNSIGNED NOT NULL,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    is_available TINYINT(1) NOT NULL DEFAULT 1,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- Sample menu data for the first existing restaurant.
START TRANSACTION;

SET @sample_restaurant_id = (SELECT MIN(id) FROM restaurants);

INSERT INTO categories (restaurant_id, name)
SELECT @sample_restaurant_id, sample.name
FROM (
    SELECT 'Starters' AS name
    UNION ALL SELECT 'Main Dishes'
    UNION ALL SELECT 'Drinks'
) AS sample
WHERE @sample_restaurant_id IS NOT NULL
  AND NOT EXISTS (
      SELECT 1 FROM categories
      WHERE restaurant_id = @sample_restaurant_id AND name = sample.name
  );

INSERT INTO products (category_id, name, price, is_available)
SELECT categories.id, sample.name, sample.price, sample.is_available
FROM (
    SELECT 'Starters' AS category_name, 'Hummus' AS name, 4.50 AS price, 1 AS is_available
    UNION ALL SELECT 'Starters', 'Fattoush', 5.00, 1
    UNION ALL SELECT 'Main Dishes', 'Chicken Shawarma', 8.50, 1
    UNION ALL SELECT 'Main Dishes', 'Falafel Wrap', 6.00, 1
    UNION ALL SELECT 'Drinks', 'Mint Lemonade', 3.50, 1
    UNION ALL SELECT 'Drinks', 'Iced Tea', 3.00, 0
) AS sample
JOIN categories ON categories.name = sample.category_name
               AND categories.restaurant_id = @sample_restaurant_id
WHERE NOT EXISTS (
    SELECT 1 FROM products
    WHERE category_id = categories.id AND name = sample.name
);

COMMIT;
