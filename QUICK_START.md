# PlayIndia - Quick Start Reference Card

## 🚀 Get Started in 5 Minutes

### Option 1: Development (Parallel Servers)

```bash
# Terminal 1 - Backend
cd Backend
python server.py
# Runs on http://localhost:5000

# Terminal 2 - Frontend  
cd Frontend/Turf/turf-website
npm start
# Runs on http://localhost:3000
```

**Access:**
- Customer App: `http://localhost:3000`
- API: `http://localhost:5000/api/*`
- Admin: `http://localhost:5000/admin`

---

### Option 2: Production (Single Server)

```bash
# Build React app
cd Frontend/Turf/turf-website
npm install
npm run build

# Run backend
cd Backend
python server.py
# Runs on http://localhost:5000
```

**Access:**
- Customer App: `http://localhost:5000/`
- Admin: `http://localhost:5000/admin`
- API: `http://localhost:5000/api/*`

---

## 📋 Setup Checklist

- [ ] Python 3.8+ installed
- [ ] Node.js 14+ installed
- [ ] MySQL running and accessible
- [ ] Backend `.env` configured
- [ ] Frontend `.env` configured
- [ ] Database created and migrated
- [ ] Backend dependencies: `pip install -r requirements.txt`
- [ ] Frontend dependencies: `npm install`

---

## 🔧 Common Commands

```bash
# Frontend - Development
npm start                    # Start dev server (http://localhost:3000)
npm run build               # Build for production
npm run build               # Production build

# Frontend - Cleanup  
npm install                 # Install/update dependencies
rm -rf node_modules         # Clear node_modules
npm cache clean --force     # Clear npm cache

# Backend
python server.py            # Start Flask server
python -c "import server"   # Test import

# Database
mysql -u root -p            # Access MySQL
> CREATE DATABASE playindia;
> USE playindia;
> [run migration SQL]
```

---

## 🌐 API Endpoints (Ready to Implement)

### Auth
- `POST /register` - Register user
- `POST /login` - Login
- `POST /verify-otp` - Verify OTP
- `GET /profile` - Get profile
- `PUT /profile` - Update profile

### Turfs
- `GET /api/turfs` - List turfs
- `GET /api/turfs/:id` - Get details
- `POST /api/turfs/:id/rate` - Rate turf

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get bookings
- `POST /api/bookings/:id/cancel` - Cancel

### Payments
- `POST /api/payments/initiate` - Start payment
- `POST /api/payments/verify` - Verify payment

---

## 🎯 Integration Layers

```
React Components
    ↓
API Service (src/services/api.js)
    ↓
REST Endpoints (Backend/server.py)
    ↓
MySQL Database
```

### Using APIs in Components

```javascript
import { TurfAPI, BookingAPI, PaymentAPI } from '../services/api';

// List turfs
const turfs = await TurfAPI.listTurfs({ city: 'Vadodara' });

// Create booking
const booking = await BookingAPI.createBooking(bookingData);

// Make payment
const payment = await PaymentAPI.initiatePayment(bookingId, amount);
```

---

## 🐛 Quick Fixes

### React won't start
```bash
cd Frontend/Turf/turf-website
rm -rf node_modules package-lock.json
npm install
npm start
```

### API Connection Issues
- Check `.env` has correct `REACT_APP_API_URL`
- Verify backend is running: `http://localhost:5000/health`
- Check CORS in Flask `ALLOWED_ORIGINS`

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### Database Connection Error
- Start MySQL service
- Check credentials in `.env`
- Verify database exists

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `Backend/server.py` | Main Flask app |
| `Frontend/Turf/turf-website/src/services/api.js` | API Service Layer |
| `Frontend/Turf/turf-website/src/components/AuthContext.js` | Auth State Mgmt |
| `Backend/.env` | Backend Config |
| `Frontend/Turf/turf-website/.env` | Frontend Config |
| `README.md` | Full Documentation |

---

## 🚨 Important Notes

1. **Use API Service Layer**: All API calls go through `src/services/api.js`
2. **Authentication**: JWT tokens stored in sessionStorage
3. **Environment Config**: Never commit `.env` files
4. **Database**: Run migration before starting backend
5. **Build Required**: Production needs `npm run build` before serving

---

## 📞 Testing Endpoints

```bash
# Test server
curl http://localhost:5000/health

# Test register
curl -X POST http://localhost:5000/register \
  -H "Content-Type: application/json" \
  -d '{"phone":"9876543210","password":"Test@123","user_type":"customer"}'

# List turfs (when implemented)
curl http://localhost:5000/api/turfs
```

---

## 🎓 Architecture Overview

```
┌─────────────────────┐
│   React Browser     │
│   (Customer App)    │
└──────────┬──────────┘
           │ (AJAX/Fetch)
┌──────────▼──────────┐
│ API Service Layer   │
│ (src/services)      │
└──────────┬──────────┘
           │ (HTTP)
┌──────────▼──────────┐
│ Flask REST API      │
│ (Backend/server.py) │
└──────────┬──────────┘
           │ (SQL)
┌──────────▼──────────┐
│ MySQL Database      │
└─────────────────────┘
```

---

## ✅ Production Checklist

- [ ] React app built: `npm run build`
- [ ] Build output verified: `build/index.html` exists
- [ ] Backend `.env` configured for production
- [ ] Database migrated and tables created
- [ ] All dependencies installed
- [ ] HTTPS configured (for production)
- [ ] Environment variables set correctly
- [ ] Error logging enabled
- [ ] Database backups configured
- [ ] SSL certificates installed

---

## 🎉 Next Steps

1. **Verify Setup**
   ```bash
   python Backend/server.py
   # Visit http://localhost:5000
   ```

2. **Implement Backend Endpoints**
   - Add database tables
   - Implement each API endpoint
   - Connect to database

3. **Test Flows**
   - User registration
   - Login & OTP
   - Booking creation
   - Payment processing

4. **Deploy**
   - Configure production environment
   - Set up HTTPS
   - Deploy to server

---

**Status: ✅ Ready for Development**

Build structure is set up. Backend and frontend are configured to work together. Now implement the business logic and database operations!
