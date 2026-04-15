# Database Setup (Current Project State)

This backend is connected to your existing MySQL database `turf`.

## Active Tables

The project currently uses these tables:

- `user`
- `user_id_sequence`
- `admin_profile`
- `admin_roles`
- `admin_role_mapping`
- `operator_profile`
- `turf_payment`
- `turf_settlement`

## Notes

- Super admin portal is already connected to this schema.
- Old setup instructions for `users`, `turfs`, `bookings`, `payments`, `favorites`, and `reviews` are no longer valid for your current DB.
- `Backend/create_database_schema.sql` is now a non-destructive verification script only.
- `Backend/migration_email_optional.sql` is now a no-op safety file.

## Quick Verification

Run this in MySQL:

```sql
USE turf;
SHOW TABLES;
```

You should see the 8 active tables listed above.

## Admin Login Seed (Optional)

If needed, you can still run:

```bash
mysql -u root -p turf < Backend/insert_test_admin.sql
```

This script inserts into:

- `user`
- `admin_profile`
- `admin_role_mapping`
