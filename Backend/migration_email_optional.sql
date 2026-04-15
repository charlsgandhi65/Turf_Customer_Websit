-- Deprecated migration file
--
-- This migration previously targeted an old `users` table that is not used in
-- the current project database.
--
-- Current production setup uses table `user` in database `turf`.
-- Keep this file as a no-op to avoid accidental schema drift.

SELECT 'No migration required. Using existing `user` table in `turf` database.' AS message;
