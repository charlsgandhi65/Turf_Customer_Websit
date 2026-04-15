# Admin Login (Using Your Existing Database)

This document reflects your existing connected MySQL database: `turf`.

## Database Tables in Use

- `user`
- `user_id_sequence`
- `admin_profile`
- `admin_roles`
- `admin_role_mapping`
- `operator_profile`
- `turf_payment`
- `turf_settlement`

## Super Admin Portal

Active frontend for super admin:

- `Frontend/playindia-website`

Backend serves it at:

- `http://localhost:5000/admin`

## How `/admin-login` Works

1. Reads `admin_username` or `phone` plus password.
2. Joins `admin_profile` + `user` + `admin_role_mapping`.
3. Validates bcrypt password.
4. Returns JWT token and admin details.

## Seed Admin (If Needed)

```bash
mysql -u root -p turf < Backend/insert_test_admin.sql
```

## Verify Seed Data

```sql
USE turf;
SELECT user_id, phone, email, user_type FROM user WHERE phone = '9999999999';
SELECT user_id, admin_username, is_active FROM admin_profile WHERE admin_username = 'superadmin';
SELECT user_id, admin_username, role_id FROM admin_role_mapping WHERE admin_username = 'superadmin';
```

## Login Test

- URL: `http://localhost:5000/admin`
- Username: `superadmin` or `9999999999`
- Password: `admin123`

## Important

- Keep table names exactly as in DB (`user`, not `users`).
- Do not run old docs/scripts that create unrelated tables for this environment.
