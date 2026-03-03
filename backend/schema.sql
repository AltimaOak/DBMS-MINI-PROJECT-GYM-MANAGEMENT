-- Database name: gym_management
CREATE DATABASE IF NOT EXISTS gym_management;
USE gym_management;

-- Table: member
CREATE TABLE IF NOT EXISTS member (
    member_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50),
    age INT,
    DOB VARCHAR(10),
    phone VARCHAR(15)
);

-- Table: trainer
CREATE TABLE IF NOT EXISTS trainer (
    trainer_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50),
    specialization VARCHAR(50),
    experience INT
);

-- Table: workout_plan
CREATE TABLE IF NOT EXISTS workout_plan (
    plan_id INT AUTO_INCREMENT PRIMARY KEY,
    plan_name VARCHAR(50),
    difficulty_level VARCHAR(10)
);

-- Table: membership_payment
CREATE TABLE IF NOT EXISTS membership_payment (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    member_id INT,
    amount DECIMAL(10, 2),
    payment_date DATE,
    payment_mode ENUM('Cash', 'Online', 'Offline'),
    FOREIGN KEY (member_id) REFERENCES member(member_id) ON DELETE CASCADE
);

-- Table: online
CREATE TABLE IF NOT EXISTS online (
    payment_id INT PRIMARY KEY,
    upi_id VARCHAR(50),
    FOREIGN KEY (payment_id) REFERENCES membership_payment(payment_id) ON DELETE CASCADE
);

-- Table: offline
CREATE TABLE IF NOT EXISTS offline (
    payment_id INT PRIMARY KEY,
    receipt_no VARCHAR(30),
    FOREIGN KEY (payment_id) REFERENCES membership_payment(payment_id) ON DELETE CASCADE
);

-- Insert some sample data
INSERT INTO workout_plan (plan_name, difficulty_level) VALUES ('Beginner Strength', 'Easy'), ('Advanced HIIT', 'Hard');
