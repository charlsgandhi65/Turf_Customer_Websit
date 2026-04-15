-- Customer-side schema for PlayIndia Turf
-- Run this against database `turf` if the customer tables do not already exist.

USE turf;

CREATE TABLE IF NOT EXISTS turfs (
    turf_id INT AUTO_INCREMENT PRIMARY KEY,
    operator_id INT NULL,
    name VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    location VARCHAR(255) NOT NULL,
    type ENUM('Indoor', 'Outdoor') NOT NULL,
    price DECIMAL(10, 2) NOT NULL DEFAULT 0,
    amenities JSON NULL,
    rating DECIMAL(3, 1) NOT NULL DEFAULT 0,
    reviews INT NOT NULL DEFAULT 0,
    available BOOLEAN NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_city (city),
    INDEX idx_type (type),
    INDEX idx_available (available)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS bookings (
    booking_id INT AUTO_INCREMENT PRIMARY KEY,
    booking_code VARCHAR(32) NOT NULL UNIQUE,
    customer_user_id INT NOT NULL,
    turf_id INT NOT NULL,
    booking_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    price_per_hour DECIMAL(10, 2) NOT NULL,
    turf_amount DECIMAL(10, 2) NOT NULL,
    booking_status ENUM('PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED', 'EXPIRED') NOT NULL DEFAULT 'PENDING',
    expires_at DATETIME NULL,
    checked_in_status ENUM('NOT_CHECKED_IN', 'CHECKED_IN') NOT NULL DEFAULT 'NOT_CHECKED_IN',
    checked_in_by_operator BOOLEAN NOT NULL DEFAULT 0,
    cancelled_at DATETIME NULL,
    cancelled_by ENUM('Customer', 'Operator', 'Admin') NULL,
    cancellation_reason TEXT NULL,
    deduction_amount DECIMAL(10, 2) NULL,
    reschedule_count INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_user_id) REFERENCES user(user_id),
    FOREIGN KEY (turf_id) REFERENCES turfs(turf_id),
    INDEX idx_booking_user (customer_user_id),
    INDEX idx_booking_turf (turf_id),
    INDEX idx_booking_date (booking_date),
    INDEX idx_booking_status (booking_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS customer_favourite (
    favourite_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    turf_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_user_turf (user_id, turf_id),
    FOREIGN KEY (user_id) REFERENCES user(user_id),
    FOREIGN KEY (turf_id) REFERENCES turfs(turf_id),
    INDEX idx_fav_user (user_id),
    INDEX idx_fav_turf (turf_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS turf_review_table (
    review_id INT AUTO_INCREMENT PRIMARY KEY,
    turf_id INT NOT NULL,
    customer_id INT NOT NULL,
    turf_rating INT NOT NULL,
    turf_review_text TEXT,
    is_booking_verified BOOLEAN NOT NULL DEFAULT 0,
    is_active ENUM('Visible', 'Hidden', 'Reported') NOT NULL DEFAULT 'Visible',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (turf_id) REFERENCES turfs(turf_id),
    FOREIGN KEY (customer_id) REFERENCES user(user_id),
    INDEX idx_review_turf (turf_id),
    INDEX idx_review_customer (customer_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO turfs (name, city, location, type, price, amenities, rating, reviews, available)
SELECT * FROM (
    SELECT 'Arena 5-a-Side', 'Vadodara', 'Ring Road, Vadodara', 'Outdoor', 800, JSON_ARRAY('Floodlights', 'Parking', 'Showers'), 4.3, 42, 1
    UNION ALL SELECT 'Thunder Box Cricket', 'Vadodara', 'Alkapuri, Vadodara', 'Outdoor', 1200, JSON_ARRAY('Floodlights', 'Water', 'Washrooms'), 4.6, 88, 1
    UNION ALL SELECT 'Court Pro Badminton', 'Vadodara', 'Manjalpur, Vadodara', 'Indoor', 500, JSON_ARRAY('AC Hall', 'Card Pay', 'Washrooms'), 4.1, 30, 0
    UNION ALL SELECT 'Speed Badminton Hub', 'Vadodara', 'Gotri, Vadodara', 'Indoor', 450, JSON_ARRAY('AC Hall', 'Parking', 'Water'), 4.4, 55, 1
    UNION ALL SELECT 'Premier Football Ground', 'Vadodara', 'Harni, Vadodara', 'Outdoor', 1000, JSON_ARRAY('Floodlights', 'Parking', 'Washrooms'), 4.5, 70, 1
    UNION ALL SELECT 'Cricket Zone', 'Vadodara', 'Karelibaug, Vadodara', 'Outdoor', 900, JSON_ARRAY('Floodlights', 'Water', 'Parking'), 4.2, 38, 1
) AS seed_data
WHERE NOT EXISTS (SELECT 1 FROM turfs LIMIT 1);
