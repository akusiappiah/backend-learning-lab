
-- =========================================
-- Products API Database Schema
-- =========================================

-- Categories table
CREATE TABLE categories (
    category_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    category_name VARCHAR(80) NOT NULL UNIQUE,
    description TEXT
);

-- Products table
CREATE TABLE products (
    product_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_name VARCHAR(120) NOT NULL,
    category_id INTEGER NOT NULL,
    price NUMERIC(10,2) NOT NULL,
    stock_quantity INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_products_categories
        FOREIGN KEY (category_id)
        REFERENCES categories(category_id),

    CONSTRAINT chk_product_price
        CHECK (price > 0),

    CONSTRAINT chk_stock_nonnegative
        CHECK (stock_quantity >= 0)
);

-- =========================================
-- Seed Categories
-- =========================================

INSERT INTO categories (category_name, description)
VALUES
    ('Electronics', 'Electronic devices and accessories'),
    ('Books', 'Books and educational materials'),
    ('Sports', 'Sports equipment and accessories'),
    ('Consumables', 'Consumable products and supplies');

-- =========================================
-- Seed Products
-- =========================================

INSERT INTO products
    (product_name, category_id, price, stock_quantity)
VALUES
    ('Wireless Mouse',
        (SELECT category_id FROM categories WHERE category_name = 'Electronics'),
        160.00, 25),

    ('USB-C Hub',
        (SELECT category_id FROM categories WHERE category_name = 'Electronics'),
        320.00, 15),

    ('Bluetooth Speaker',
        (SELECT category_id FROM categories WHERE category_name = 'Electronics'),
        450.00, 20),

    ('Football',
        (SELECT category_id FROM categories WHERE category_name = 'Sports'),
        205.00, 22),

    ('Basketball',
        (SELECT category_id FROM categories WHERE category_name = 'Sports'),
        220.00, 10),

    ('SQL for Beginners',
        (SELECT category_id FROM categories WHERE category_name = 'Books'),
        350.00, 12);
