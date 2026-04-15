# PlayIndia - Turf Booking Platform

A complete, production-ready turf booking platform with separate admin dashboard and customer application.

## 📋 Overview

**PlayIndia** is a multi-module platform for booking sports turfs (cricket, badminton, football, etc.) with:

- **Customer Module** (React SPA) - Browse and book turfs
- **Admin Module** (HTML/CSS/JS) - Financial management and operations
- **Backend API** (Flask) - Secure REST API with JWT authentication
- **Database** (MySQL) - Production-ready schema

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 14+ (for frontend build)
- MySQL Server
- pip (Python package manager)
- npm (Node package manager)

### Development Mode (Parallel) - Fastest Setup

**Terminal 1: Backend**
```bash
cd Backend
pip install -r requirements.txt
python server.py
```
Backend runs on: `http://localhost:5000`

**Terminal 2: Frontend**
```bash
cd Frontend/Turf/turf-website
npm installa
npm start
```
Frontend runs on: `http://localhost:3000`

Access:
- Customer App: `http://localhost:3000`
- API Calls: `http://localhost:5000` (via CORS)

### Production Mode (Single Server) - Single Command

```bash
# From project root
./build.sh        # On Linux/Mac
# OR
build.bat         # On Windows

# Then:
cd Backend
python server.py
# Visit http://localhost:5000
```

---

## 📁 Project Structure

```
Product/
│
├── Backend/                           # Flask REST API
│   ├── server.py                     # Main application
│   ├── requirements.txt              # Python dependencies
│   ├── .env                          # Configuration
│   ├── migration_email_optional.sql  # Database migration
│   └── Steps.txt                     # Setup instructions
│
├── Frontend/
│   ├── playindia-website/            # Admin dashboard (existing)
│   │   ├── index.html
│   │   ├── super_admin_login.html
│   │   ├── dashboard.html
│   │   └── [other admin pages]
│   │
│   └── Turf/                         # Customer app (React - NEW)
│       └── turf-website/
│           ├── src/
│           │   ├── services/api.js       # API Service Layer
│           │   ├── components/
│           │   │   ├── AuthContext.js    # Auth state management
│           │   │   ├── Login.js
│           │   │   ├── Register.js
│           │   │   ├── BookTurf.js
│           │   │   ├── MyBookings.js
│           │   │   ├── PaymentGateway.js
│           │   │   └── [other components]
│           │   ├── App.js
│           │   └── index.js
│           ├── build/                    # Production build (generated)
│           ├── package.json
│           ├── .env                      # Frontend config
│           └── .env.example
│
├── build.sh                          # Build script (Linux/Mac)
├── build.bat                         # Build script (Windows)
├── INTEGRATION_GUIDE.md             # Integration documentation
├── PRODUCTION_BUILD_GUIDE.md        # Deployment guide
└── README.md                        # This file
```

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│         Web Browsers                        │
├─────────────────────────────────────────────┤
│ Customer App (React)  │  Admin Dashboard    │
│ :3000 (dev)          │  :5000/admin        │
│ :5000 (prod)         │                     │
├─────────────────────────────────────────────┤
│         Flask API Server (port 5000)       │
│ ├─ Authentication (register, login, OTP)  │
│ ├─ Turfs API                               │
│ ├─ Bookings API                            │
│ ├─ Payments API                            │
│ ├─ Favorites API                           │
│ └─ Reviews API                             │
├─────────────────────────────────────────────┤
│         MySQL Database                      │
│ ├─ users, turfs, bookings                  │
│ ├─ payments, favorites, reviews            │
│ └─ admin_profile, settlements              │
└─────────────────────────────────────────────┘
```

---

## 🔑 Key Features

### Customer Application
✅ User registration & login with OTP  
✅ Browse & filter turfs by city, sport, price  
✅ View turf details with images, amenities, ratings  
✅ Make bookings for specific dates/times  
✅ Payment processing (Razorpay ready)  
✅ Favorites management  
✅ Booking history & status tracking  
✅ User profile & password management  
✅ ⭐ Reward badges & gamification  
✅ Responsive mobile-friendly design  

### Admin Dashboard
✅ Financial management & reporting  
✅ Settlement tracking & approvals  
✅ Operator management  
✅ Payment monitoring  
✅ Refund processing  
✅ City-wise & turf-wise revenue analytics  

### Backend
✅ JWT-based authentication  
✅ Password hashing (bcrypt)  
✅ Rate limiting for security  
✅ CORS protection  
✅ Database connection pooling  
✅ Comprehensive input validation  
✅ Centralized API service layer  
✅ Production-ready error handling  

---

## 🔐 Security

- **Authentication**: JWT tokens (7-day expiration)
- **Password Security**: bcrypt hashing
- **Rate Limiting**: Prevents brute force attacks
- **Input Validation**: Phone, email, password strength
- **CORS**: Configurable for security
- **SQL Injection Prevention**: Parameterized queries
- **Session Management**: sessionStorage for tokens
- **Authorization**: User type-based access control

---

## 📊 API Endpoints

### Authentication
```
POST   /register                - Register new customer
POST   /login                   - Login user
POST   /verify-otp              - Verify OTP
GET    /profile                 - Get user profile
PUT    /profile                 - Update profile
POST   /change-password         - Change password
```

### Turfs
```
GET    /api/turfs               - List all turfs (with filters)
GET    /api/turfs/:id           - Get turf details
GET    /api/turfs/:id/availability - Check availability
GET    /api/turfs/by-city/:city - Turfs in specific city
GET    /api/turfs/search        - Search turfs
POST   /api/turfs/:id/rate      - Rate a turf
```

### Bookings
```
POST   /api/bookings            - Create new booking
GET    /api/bookings            - Get user bookings
GET    /api/bookings/:id        - Get booking details
POST   /api/bookings/:id/cancel - Cancel booking
POST   /api/bookings/:id/reschedule - Reschedule
```

### Payments
```
POST   /api/payments/initiate   - Start payment
POST   /api/payments/verify     - Verify payment
GET    /api/payments            - Payment history
POST   /api/refunds             - Request refund
```

### Other
```
GET    /api/favorites           - Get favorites
POST   /api/favorites           - Add to favorites
DELETE /api/favorites/:id       - Remove favorite
GET    /api/cities              - Get all cities
GET    /api/sports              - Get all sports
```

---

## 🛠️ Setup Instructions

### 1. Backend Setup

```bash
cd Backend

# Install Python dependencies
pip install -r requirements.txt

# Copy and configure environment
cp .env.example .env
# Edit .env with your database credentials

# Create database
mysql -u root -p
> CREATE DATABASE playindia;

# Run migration
mysql -u root -p playindia < migration_email_optional.sql

# Start server
python server.py
```

### 2. Frontend Setup

```bash
cd Frontend/Turf/turf-website

# Install dependencies
npm install

# Configure environment
cp .env.example .env

# Development mode
npm start
# OR Production mode
npm run build

# For production, the Flask backend will serve the build
```

### 3. Environment Configuration

**Backend/.env**
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=playindia
SECRET_KEY=generate-a-random-string
JWT_SECRET_KEY=generate-another-random-string
ALLOWED_ORIGINS=*
PORT=5000
DEBUG=True
```

**Frontend/Turf/turf-website/.env**
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENV=development
REACT_APP_DEBUG=true
```

---

## 🗄️ Database Setup

The database schema includes tables for:
- Users (with types: customer, operator, admin)
- Turfs (venues with details)
- Bookings (turf reservations)
- Payments (transaction records)
- Favorites (user preferences)
- Reviews (ratings and comments)
- Administrative tables (settlements, admin profiles)

Run the migration file to set up the database:
```bash
mysql -u root -p playindia < Backend/migration_email_optional.sql
```

---

## 🚀 Deployment

### Production Build

```bash
# From project root (Windows)
build.bat

# From project root (Linux/Mac)
./build.sh

# Or manually:
cd Frontend/Turf/turf-website
npm install
npm run build
```

### Start Production Server

```bash
cd Backend
python server.py
# Server runs on http://localhost:5000 or configured PORT
```

### Production Environment

Create `Frontend/Turf/turf-website/.env.production`:
```
REACT_APP_API_URL=https://yourdomain.com
REACT_APP_ENV=production
REACT_APP_DEBUG=false
```

---

## 📱 User Flows

### Customer Registration
1. User enters phone number → OTP sent
2. User verifies OTP → Profile setup
3. User sets password → Account created
4. User redirected to home/dashboard

### Booking Flow
1. Browse turfs by city/sport/price
2. View turf details & availability
3. Select date/time slot
4. Add to cart (future feature)
5. Proceed to payment
6. Payment verification (Razorpay)
7. Booking confirmation

### Admin Flow
1. Login with admin credentials
2. View financial dashboards
3. Manage settlements
4. Process refunds
5. Monitor operators

---

## 🧪 Testing

### API Testing
```bash
# Test server health
curl http://localhost:5000/health

# Test registration
curl -X POST http://localhost:5000/register \
  -H "Content-Type: application/json" \
  -d '{"phone":"9876543210","password":"Test@123","user_type":"customer"}'

# Test login
curl -X POST http://localhost:5000/login \
  -H "Content-Type: application/json" \
  -d '{"phone":"9876543210","password":"Test@123"}'
```

### Frontend Testing
```bash
# In development
npm start
# Test all components at http://localhost:3000

# After build
npm run build
# Test production version with backend serving
```

---

## 📝 Development Notes

### Technology Stack
- **Frontend**: React 19.2, React Router 6.3
- **Backend**: Flask 3.0, MySQL Connector
- **Authentication**: JWT, bcrypt
- **Styling**: CSS-in-JS (React)
- **Database**: MySQL 8.0+
- **APIs**: RESTful design

### Key Services
- **API Layer**: `Frontend/Turf/turf-website/src/services/api.js`
- **Auth Context**: `Frontend/Turf/turf-website/src/components/AuthContext.js`
- **Backend API**: `Backend/server.py`

### Component Communication
All React components use centralized API service:
```javascript
import { TurfAPI, BookingAPI, PaymentAPI } from '../services/api';

// Components are decoupled from API implementation
const turfs = await TurfAPI.listTurfs({ city: 'Vadodara' });
```

---

## 🐛 Troubleshooting

### Frontend Build Issues
```bash
# Clear cache and reinstall
cd Frontend/Turf/turf-website
rm -rf node_modules package-lock.json
npm install
npm run build
```

### CORS Errors
- Check `ALLOWED_ORIGINS` in `Backend/.env`
- Verify `REACT_APP_API_URL` in frontend config
- Ensure Flask CORS is properly configured

### Database Connection Failed
- Check MySQL service is running
- Verify credentials in `.env`
- Ensure database exists: `mysql -u root -p -e "SHOW DATABASES;"`

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5000 | xargs kill -9
```

---

## 📚 Documentation Files

- **INTEGRATION_GUIDE.md** - Integration between modules
- **PRODUCTION_BUILD_GUIDE.md** - Deployment & production setup
- **Backend/README.md** - Backend API documentation
- **Backend/Steps.txt** - Backend setup steps

---

## 🤝 Contributing

When adding new features:
1. Create/update backend endpoints
2. Update API service layer in frontend
3. Create React components using the API
4. Add error handling and validation
5. Test end-to-end

---

## 📞 Support & Issues

### Common Issues

1. **React App Not Loading**  
   → Check if backend is running: `http://localhost:5000/health`
   → Check browser console for errors

2. **API Calls Failing**  
   → Verify Flask is running
   → Check `.env` configuration
   → Look at server.log for details

3. **Database Errors**  
   → Ensure MySQL is running
   → Check DB credentials
   → Run migration: `mysql -u root -p playindia < migration.sql`

### Debug Mode
Enable debug logging:
```
# In Frontend `.env`
REACT_APP_DEBUG=true

# Check server.log for backend errors
tail -f Backend/server.log
```

---

## License

This project is private and for Navrachana University Minor Project.

---

## Version

**Current**: 1.0.0 (Production Ready)

**Last Updated**: April 2026

---

**Ready to launch? Start with:**
```bash
./build.sh        # Build the React app
cd Backend
python server.py  # Start the server
# Visit http://localhost:5000
```

**Happy Coding! 🎉**
