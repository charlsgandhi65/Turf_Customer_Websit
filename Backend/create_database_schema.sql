-- PlayIndia MySQL Baseline (turf database)
--
-- IMPORTANT:
-- This project is now aligned to your existing database tables and naming.
-- Do not use old schema files that create users/turfs/bookings/payments/favorites/reviews.
--
-- Expected tables in database `turf`:
--   user
--   user_id_sequence
--   admin_profile
--   admin_roles
--   admin_role_mapping
--   operator_profile
--   turf_payment
--   turf_settlement

-- Non-destructive verification script
USE turf;

SHOW TABLES;

DESCRIBE user;
DESCRIBE user_id_sequence;
DESCRIBE admin_profile;
DESCRIBE admin_roles;
DESCRIBE admin_role_mapping;
DESCRIBE operator_profile;
DESCRIBE turf_payment;
DESCRIBE turf_settlement;
