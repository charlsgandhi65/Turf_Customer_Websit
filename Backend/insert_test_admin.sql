-- Insert Test Super Admin User
-- Password: admin123 (bcrypt hashed)
-- Phone: 9999999999 OR Email: admin@playindia.com

-- Insert Test Super Admin User into your actual database tables
-- This inserts into: user → admin_profile → admin_role_mapping

-- Step 1: Insert into user table with ADMIN user_type
INSERT INTO user (phone, email, password_hash, user_type, is_active, created_at, updated_at) 
VALUES (
    '9999999999', 
    'admin@playindia.com', 
    '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtEMwegqDmVfzMDMSUfYNrBE7Thi',
    'ADMIN',
    1,
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE 
    password_hash = '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtEMwegqDmVfzMDMSUfYNrBE7Thi',
    updated_at = NOW();

-- Get the user_id (usually the last inserted ID)
-- Step 2: Insert into admin_profile table
INSERT INTO admin_profile (user_id, admin_username, is_active, created_at, updated_at)
SELECT user_id, 'superadmin', 1, NOW(), NOW() 
FROM user 
WHERE phone = '9999999999' AND user_type = 'ADMIN'
ON DUPLICATE KEY UPDATE is_active = 1;

-- Step 3: Insert into admin_role_mapping table (role_id = 1 for super admin)
INSERT INTO admin_role_mapping (user_id, admin_username, role_id, created_at)
SELECT user_id, 'superadmin', 1, NOW() 
FROM user 
WHERE phone = '9999999999' AND user_type = 'ADMIN'
ON DUPLICATE KEY UPDATE role_id = 1;

-- Verify insertion
SELECT 'Admin user created successfully!' AS status;
SELECT * FROM user WHERE phone = '9999999999';
SELECT * FROM admin_profile WHERE admin_username = 'superadmin';
SELECT * FROM admin_role_mapping WHERE admin_username = 'superadmin';
