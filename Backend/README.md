# Turf Booking Server
# For killing the server: taskkill /PID 26240 /F
A secure Flask-based REST API for turf booking management with JWT authentication.

## Features

- ✅ Secure JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Rate limiting on sensitive endpoints
- ✅ Input validation (email, phone, password strength)
- ✅ Database connection pooling
- ✅ Environment-based configuration
- ✅ Comprehensive error handling
- ✅ Request logging
- ✅ CORS protection
- ✅ SQL injection prevention

## Prerequisites

- Python 3.8 or higher
- MySQL Server
- pip (Python package manager)

## Installation

1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and update the following:
   - Database credentials (`DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`)
   - Generate secure secret keys (see instructions below)
   - Set allowed CORS origins for your frontend

3. **Generate secure secret keys:**
   ```bash
   python -c "import secrets; print('SECRET_KEY=' + secrets.token_hex(32))"
   python -c "import secrets; print('JWT_SECRET_KEY=' + secrets.token_hex(32))"
   ```
   Copy these to your `.env` file.

4. **Set up the database:**
    This backend is configured for your existing MySQL schema in database `turf`.

    Required tables:
    - `user`
    - `user_id_sequence`
    - `admin_profile`
    - `admin_roles`
    - `admin_role_mapping`
    - `operator_profile`
    - `turf_payment`
    - `turf_settlement`

    Use `Backend/create_database_schema.sql` as a verification script (non-destructive).

## Running the Server

**Development mode:**
```bash
python server.py
```

**Production mode:**
Set `DEBUG=False` in `.env`, then:
```bash
python server.py
```

For production, use a WSGI server like Gunicorn:
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 server:app
```

## API Endpoints

### Public Endpoints

#### Register User
```http
POST /register
Content-Type: application/json

{
    "phone": "9876543210",
    "email": "user@example.com",  // Optional
    "password": "SecurePass123",
    "user_type": "customer"
}
```

**Required Fields:**
- `phone`: 10-digit Indian phone number
- `password`: Must meet password requirements
- `user_type`: customer, operator, operator_admin, or super_admin
- `email`: Required for operator, operator_admin, and super_admin

**Optional Fields:**
- `email`: Optional for customer only

**Password Requirements:**
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one digit

**User Types:** `customer`, `operator`, `operator_admin`, `super_admin`

**Response:**
```json
{
    "message": "User registered successfully",
    "user_type": "customer"
}
```

#### Login
```http
POST /login
Content-Type: application/json

{
    "phone": "9876543210",
    "password": "SecurePass123"
}
```

**Response:**
```json
{
    "message": "Login successful",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user_id": 1,
    "user_type": "customer"
}
```

### Protected Endpoints

Include the JWT token in the Authorization header:
```http
Authorization: Bearer <your_token_here>
```

#### Get User Profile
```http
GET /profile
Authorization: Bearer <token>
```

**Response:**
```json
{
    "user_id": 1,
    "phone": "9876543210",
    "email": "user@example.com",
    "user_type": "customer"
}
```

#### Health Check
```http
GET /health
```

**Response:**
```json
{
    "status": "healthy",
    "database": "connected"
}
```

## Rate Limits

- Registration: 5 requests per minute
- Login: 10 requests per minute
- Global: 200 requests per day, 50 per hour

## Security Features

1. **Environment Variables:** Sensitive data stored in `.env` file
2. **Password Hashing:** bcrypt with salt
3. **JWT Tokens:** Expire after 7 days
4. **Rate Limiting:** Prevents brute force attacks
5. **Input Validation:** Email, phone, password validation
6. **CORS:** Restricted to specific origins
7. **SQL Injection Protection:** Parameterized queries
8. **Connection Pooling:** Prevents connection exhaustion

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (invalid credentials/token)
- `404` - Not Found
- `409` - Conflict (duplicate user)
- `429` - Too Many Requests (rate limit)
- `500` - Internal Server Error

## Logging

Application logs are written to:
- Console (stdout)
- `server.log` file

## Production Deployment Checklist

- [ ] Set `DEBUG=False` in `.env`
- [ ] Generate strong `SECRET_KEY` and `JWT_SECRET_KEY`
- [ ] Update `DB_PASSWORD` with production credentials
- [ ] Set `ALLOWED_ORIGINS` to your production frontend URL
- [ ] Use HTTPS in production
- [ ] Use a production WSGI server (Gunicorn, uWSGI)
- [ ] Set up a reverse proxy (Nginx, Apache)
- [ ] Configure firewall rules
- [ ] Set up SSL/TLS certificates
- [ ] Enable database backups
- [ ] Monitor logs and set up alerts
- [ ] Never commit `.env` to version control

## License

MIT
