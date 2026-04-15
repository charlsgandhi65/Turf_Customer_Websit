# Admin Login Fix (Current Database)

This guide is aligned to your current MySQL database `turf` and current backend logic.

## Current Login Query Path

`/admin-login` checks admin credentials by joining:

- `admin_profile`
- `user`
- `admin_role_mapping`

It accepts either:

- `admin_username`
- `phone`

And validates password using bcrypt hash from `user.password_hash`.

## Required Tables

- `user`
- `admin_profile`
- `admin_role_mapping`

## Insert/Update Test Admin

Use the provided seed script:

```bash
mysql -u root -p turf < Backend/insert_test_admin.sql
```

This script writes to:

- `user`
- `admin_profile`
- `admin_role_mapping`

## Start Server

```bash
cd Backend
python server.py
```

## Test Super Admin Login

Open:

- `http://localhost:5000/admin`

Test credentials:

- Username/Phone: `superadmin` or `9999999999`
- Password: `admin123`

## Quick Troubleshooting

1. Verify tables exist:

```sql
USE turf;
SHOW TABLES;
```

2. Verify admin row exists:

```sql
SELECT user_id, phone, email, user_type, is_active FROM user WHERE phone = '9999999999';
SELECT user_id, admin_username, is_active FROM admin_profile WHERE admin_username = 'superadmin';
SELECT user_id, admin_username, role_id FROM admin_role_mapping WHERE admin_username = 'superadmin';
```

3. If login fails, confirm hash is bcrypt (`$2` prefix) and admin profile is active.

## Notes

- This project uses table name `user` (singular), not `users`.
- Super admin portal frontend used by backend is in `Frontend/playindia-website`.
