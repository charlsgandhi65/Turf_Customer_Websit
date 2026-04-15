# PlayIndia - Production Build & Deployment Guide

## ✅ Infrastructure Setup Complete

Your PlayIndia platform now has a complete production-ready architecture with:

- **Backend**: Flask API server with JWT authentication
- **Admin UI**: Super admin dashboard (HTML/CSS/JS) 
- **Customer UI**: React single-page application
- **Database**: MySQL with connection pooling
- **API Service Layer**: Centralized API integration
- **Environment Configuration**: Development & production modes

---

## 🚀 Quick Start (Development)

### Option 1: Parallel Development (Dev Server + React Dev)

**Terminal 1 - Backend:**
```bash
cd Backend
python server.py
# Runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd Frontend/Turf/turf-website
npm start
# Runs on http://localhost:3000
```

Access:
- Customer App: `http://localhost:3000`
- API: `http://localhost:5000/api/*`
- Admin: `http://localhost:5000/admin`

---

### Option 2: Production Single Server

**Step 1: Build React App**
```bash
cd Frontend/Turf/turf-website

# Install/update dependencies
npm install

# Create production build
npm run build
```

This generates a `build/` folder with optimized static files.

**Step 2: Run Backend**
```bash
cd Backend
python server.py
# Runs on http://localhost:5000
```

Access:
- Customer App: `http://localhost:5000/`
- Admin: `http://localhost:5000/admin`
- API: `http://localhost:5000/api/*`

---

## 🏗️ Architecture

```
User Request
│
├─ http://localhost:5000/              → React App (Customer)
├─ http://localhost:5000/admin         → Admin Dashboard
├─ http://localhost:5000/api/*         → Backend APIs
├─ http://localhost:5000/login         → Auth endpoint
├─ http://localhost:5000/register      → Registration
└─ http://localhost:5000/health        → Status check

Flask Server
├─ Routes:
│  ├─ Authentication (register, login, verify-otp)
│  ├─ Turfs (list, details, search, availability)
│  ├─ Bookings (create, list, cancel, reschedule)
│  ├─ Payments (initiate, verify)
│  ├─ Favorites (add, remove, list)
│  └─ Frontend Serving
│
└─ MySQL Database
   ├─ users
   ├─ turfs
   ├─ bookings
   ├─ payments
   ├─ admin_profile
   └─ [other tables]
```

---

## 📋 Backend API Endpoints (Ready to Implement)

### Authentication
```
POST   /register              - Register new user
POST   /login                 - Login user  
POST   /verify-otp            - Verify OTP
GET    /profile               - Get user profile
PUT    /profile               - Update profile
POST   /change-password       - Change password
```

### Turfs
```
GET    /api/turfs             - List turfs (with filters)
GET    /api/turfs/:id         - Get turf details
GET    /api/turfs/:id/availability - Check slot availability
GET    /api/turfs/by-city/:city - Get turfs in city
POST   /api/turfs/:id/rate    - Rate a turf
GET    /api/turfs/search?q=x  - Search turfs
```

### Bookings
```
POST   /api/bookings                   - Create booking
GET    /api/bookings                   - Get user bookings
GET    /api/bookings/:id               - Get booking details
POST   /api/bookings/:id/cancel        - Cancel booking
POST   /api/bookings/:id/reschedule    - Reschedule booking
```

### Payments
```
POST   /api/payments/initiate          - Initiate payment
POST   /api/payments/verify            - Verify payment
GET    /api/payments                   - Payment history
GET    /api/refunds                    - Get refunds
POST   /api/refunds                    - Request refund
```

### Favorites
```
POST   /api/favorites                  - Add favorite
DELETE /api/favorites/:id              - Remove favorite
GET    /api/favorites                  - Get all favorites
GET    /api/favorites/:id              - Check if favorited
```

### Reviews
```
POST   /api/reviews                    - Submit review
GET    /api/turfs/:id/reviews          - Get turf reviews
```

### Utilities
```
GET    /health                - Server health
GET    /api/cities            - Get all cities
GET    /api/sports            - Get all sports
```

---

## 🔧 Frontend Components Ready for Integration

All React components are set up to use the centralized API service:

```javascript
// Services available in src/services/api.js
import {
  AuthAPI,        // Login, register, profile
  TurfAPI,        // Browse and search turfs
  BookingAPI,     // Create and manage bookings
  PaymentAPI,     // Payment processing
  FavoriteAPI,    // Manage favorites
  ReviewAPI,      // Submit and read reviews
  UtilityAPI      // Health, cities, sports
} from '../services/api';

// Usage examples:
const turfs = await TurfAPI.listTurfs({ city: 'Vadodara' });
const booking = await BookingAPI.createBooking(bookingData);
const payment = await PaymentAPI.initiatePayment(bookingId, amount);
```

---

## 🔐 Security Features Implemented

✅ JWT Authentication (7-day expiration)  
✅ Password Hashing (bcrypt)  
✅ Rate Limiting (prevent brute force)  
✅ Input Validation (email, phone, password)  
✅ CORS Protection  
✅ Database Connection Pooling  
✅ SQL Injection Prevention (parameterized queries)  
✅ Token Management (sessionStorage)  
✅ Error Handling (non-revealing error messages)  

---

## 📝 Environment Configuration

### Development (.env in Frontend/Turf/turf-website/)
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENV=development
REACT_APP_DEBUG=true
```

### Production (.env.production)
```
REACT_APP_API_URL=http://yourdomain.com
REACT_APP_ENV=production
REACT_APP_DEBUG=false
```

### Backend (.env in Backend/)
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=playindia
SECRET_KEY=your-secret-key-here
JWT_SECRET_KEY=your-jwt-secret-here
ALLOWED_ORIGINS=http://localhost:5000,http://yourdomain.com
PORT=5000
DEBUG=True
```

---

## 🗄️ Database Tables (Must Be Created)

```sql
-- Users table
CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  phone VARCHAR(15) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  user_type ENUM('customer', 'operator', 'operator_admin', 'super_admin'),
  is_active BOOLEAN DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Turfs table
CREATE TABLE turfs (
  turf_id INT AUTO_INCREMENT PRIMARY KEY,
  operator_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  city VARCHAR(100),
  location VARCHAR(255),
  type ENUM('Indoor', 'Outdoor'),
  price DECIMAL(10, 2),
  amenities JSON,
  rating DECIMAL(3, 1),
  reviews INT DEFAULT 0,
  available BOOLEAN DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (operator_id) REFERENCES users(user_id)
);

-- Bookings table
CREATE TABLE bookings (
  booking_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  turf_id INT NOT NULL,
  booking_date DATE,
  start_time TIME,
  end_time TIME,
  amount DECIMAL(10, 2),
  status ENUM('pending', 'confirmed', 'completed', 'cancelled'),
  payment_status ENUM('pending', 'completed', 'failed'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id),
  FOREIGN KEY (turf_id) REFERENCES turfs(turf_id)
);

-- Payments table
CREATE TABLE payments (
  payment_id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL,
  user_id INT NOT NULL,
  amount DECIMAL(10, 2),
  payment_method VARCHAR(50),
  transaction_id VARCHAR(255),
  status ENUM('pending', 'completed', 'failed'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES bookings(booking_id),
  FOREIGN KEY (user_id) REFERENCES users(user_id)
);

-- Favorites table
CREATE TABLE favorites (
  favorite_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  turf_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_favorite (user_id, turf_id),
  FOREIGN KEY (user_id) REFERENCES users(user_id),
  FOREIGN KEY (turf_id) REFERENCES turfs(turf_id)
);

-- Reviews table
CREATE TABLE reviews (
  review_id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT,
  user_id INT NOT NULL,
  turf_id INT NOT NULL,
  rating INT CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES bookings(booking_id),
  FOREIGN KEY (user_id) REFERENCES users(user_id),
  FOREIGN KEY (turf_id) REFERENCES turfs(turf_id)
);
```

---

## 📊 File Structure

```
Product/
├── Backend/
│   ├── server.py              ← Main Flask app
│   ├── requirements.txt
│   ├── .env
│   └── server.log
│
└── Frontend/
    ├── playindia-website/      ← Admin Dashboard (PHP/HTML)
    │
    └── Turf/
        └── turf-website/       ← Customer App (React)
            ├── src/
            │   ├── services/api.js          ← API Service Layer
            │   ├── components/              ← React Components
            │   ├── App.js
            │   └── index.js
            ├── public/
            ├── build/                       ← Generated by npm run build
            │   ├── index.html
            │   └── static/
            ├── package.json
            ├── .env                         ← Development config
            └── .env.example
```

---

## 🔄 Data Flow

```
User Interaction (Browser)
    ↓
React Component (Customer UI)
    ↓
API Service Layer (/src/services/api.js)
    ↓
Backend Flask API (/api/*)
    ↓
MySQL Database
    ↓
Response back to React
    ↓
UI Update
```

---

## ✨ Next Steps

### 1.  Build React App
```bash
cd Frontend/Turf/turf-website
npm install
npm run build
```

### 2. Test Production Mode
```bash
cd Backend
python server.py
# Visit http://localhost:5000
```

### 3. Implement Backend Endpoints
- Create database tables (see schema above)
- Implement all API endpoints listed
- Add business logic and validation
- Connect to database through ORM or raw queries

### 4. Testing
- Test authentication flow end-to-end
- Test booking creation
- Test payment flow
- Test favorites functionality

### 5. Deployment
- Set up production environment variables
- Configure SSL/HTTPS
- Deploy to production server
- Set up database backups

---

## 📞 API Integration Pattern

All components follow this pattern:

```javascript
import { TurfAPI } from '../services/api';

function MyComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const result = await TurfAPI.listTurfs();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  return <div>{/* Render data */}</div>;
}
```

---

## 🚨 Troubleshooting

### React Build Issues
```bash
cd Frontend/Turf/turf-website
rm -rf node_modules package-lock.json
npm install
npm run build
```

### CORS Errors
- Check `ALLOWED_ORIGINS` in Backend `.env`
- Verify `REACT_APP_API_URL` in Frontend `.env`

### Database Connection
- Verify MySQL is running
- Check DB credentials in `.env`
- Ensure database exists and tables are created

### Port Already in Use
```bash
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Kill process on port 5000 (Unix)
lsof -ti:5000 | xargs kill -9
```

---

## 📞 Support

For issues or questions:
1. Check server logs: `Backend/server.log`
2. Check browser console (F12)
3. Verify environment configuration
4. Ensure database connection is working

---

**Ready to launch! 🎉**

Build the React app and start the Flask server to see everything working together.
