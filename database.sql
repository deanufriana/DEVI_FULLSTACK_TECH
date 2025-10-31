-- Assignment Test MSI
-- PostgreSQL Database Setup

-- Create database (run this separately as superuser)
-- CREATE DATABASE assignment-msi;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    phone VARCHAR(20),
    address TEXT,
    role VARCHAR(20) NOT NULL DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index on email and username for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at
CREATE TRIGGER update_users_updated_at 
    BEFORE UPDATE ON users 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

INSERT INTO users (username, email, password, full_name, phone, address, role, created_at, updated_at) VALUES
('admin', 'admin@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Admin', '+1234567890', '123 Main Street, New York, NY 10001', 'admin', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('jane_smith', 'jane.smith@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Jane Smith', '+1234567891', '456 Oak Avenue, Los Angeles, CA 90001', 'user', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('bob_johnson', 'bob.johnson@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Bob Johnson', '+1234567892', '789 Pine Road, Chicago, IL 60601', 'user', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('alice_williams', 'alice.williams@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Alice Williams', '+1234567893', '321 Elm Street, Houston, TX 77001', 'user', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('charlie_brown', 'charlie.brown@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Charlie Brown', '+1234567894', '654 Maple Drive, Phoenix, AZ 85001', 'admin', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('diana_prince', 'diana.prince@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Diana Prince', '+1234567895', '987 Cedar Lane, Philadelphia, PA 19101', 'user', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('edward_norton', 'edward.norton@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Edward Norton', '+1234567896', '147 Birch Boulevard, San Antonio, TX 78201', 'user', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('fiona_green', 'fiona.green@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Fiona Green', '+1234567897', '258 Willow Way, San Diego, CA 92101', 'user', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('george_lucas', 'george.lucas@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'George Lucas', '+1234567898', '369 Spruce Court, Dallas, TX 75201', 'admin', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('helen_keller', 'helen.keller@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Helen Keller', '+1234567899', '741 Ash Place, San Jose, CA 95101', 'user', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('ivan_petrov', 'ivan.petrov@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Ivan Petrov', '+1234567900', '852 Fir Circle, Austin, TX 78701', 'user', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('julia_roberts', 'julia.roberts@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Julia Roberts', '+1234567901', '963 Poplar Square, Jacksonville, FL 32201', 'user', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('kevin_hart', 'kevin.hart@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Kevin Hart', '+1234567902', '159 Hickory Heights, San Francisco, CA 94101', 'user', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('lisa_simpson', 'lisa.simpson@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Lisa Simpson', '+1234567903', '357 Chestnut Terrace, Columbus, OH 43201', 'user', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('michael_jordan', 'michael.jordan@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Michael Jordan', '+1234567904', '468 Walnut Grove, Charlotte, NC 28201', 'admin', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('nancy_wilson', 'nancy.wilson@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Nancy Wilson', '+1234567905', '579 Cypress Ridge, Fort Worth, TX 76101', 'user', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('oscar_wilde', 'oscar.wilde@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Oscar Wilde', '+1234567906', '680 Magnolia Park, Detroit, MI 48201', 'user', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('patricia_adams', 'patricia.adams@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Patricia Adams', '+1234567907', '791 Dogwood Drive, El Paso, TX 79901', 'user', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('quentin_tarantino', 'quentin.tarantino@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Quentin Tarantino', '+1234567908', '802 Sycamore Street, Seattle, WA 98101', 'user', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('rachel_green', 'rachel.green@example.com', '$2b$10$7pk1qWxzr62KfKa9yhehf.2BJGqMEUS8AgWQBMxO9rJzmWPtZt0kO', 'Rachel Green', '+1234567909', '913 Redwood Avenue, Denver, CO 80201', 'user', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);