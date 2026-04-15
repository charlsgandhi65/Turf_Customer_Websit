# PlayIndia Turf - Integration & Deployment Guide

## Project Structure

```
Product/
├── Backend/                    # Flask API Server
│   ├── server.py             # Main Flask app
│   ├── requirements.txt
│   ├── .env                  # Backend config
│   └── server.log
│
└── Frontend/
    ├── playindia-website/    # Admin Dashboard (served at /admin)
    │
└── Turf/
        └── turf-website/     # Customer App (React)
            ├── src/
            │   ├── services/api.js    # API Service Layer
            │   ├── components/
            │   └── App.js
            ├── public/
            ├── build/                 # Production build (generated after npm run build)
            ├── .env
            └── .env.example
```

## Setup Instructions

### 1. Backend Setup

```bash
cd Backend
pip install -r requirements.txt

# Configure .env file
cp .env.example .env
# Edit .env with your database credentials

# Run the server
python server.py
```

Server runs on: `http://localhost:5000`

### 2. Frontend - Development

```bash
cd Frontend/Turf/turf-website

# Install dependencies
npm install

# Create .env from template
cp .env.example .env

# Start development server (runs on port 3000)
npm start
```

### 3. Frontend - Production Build

```bash
cd Frontend/Turf/turf-website

# Build for production
npm run build

# This creates a `build/` folder with optimized React app
```

## Integration Phases

### Phase 1: Development ✓ (Current)
- React app runs on `http://localhost:3000`
- Backend API runs on `http://localhost:5000`
- React connects to backend APIs
- Environment: `.env` with `REACT_APP_API_URL=http://localhost:5000`

### Phase 2: Production (Next)
- React production build served by Flask backend
- Single server instance (localhost:5000)
- React app served at root `/`
- All API endpoints prefixed with `/api`
- Environment: `REACT_APP_API_URL=` (empty for same-origin)

### Phase 3: Database Integration
- Replace mock APIs with real database calls
- Implement all CRUD operations
- Add data validation & business logic

### Phase 4: Deployment
- Configure production environment variables
- Set up SSL/HTTPS
- Configure CORS for production domain
- Deploy to production server

## API Integration Pattern

All API calls go through **`/src/services/api.js`** service layer:

```javascript
// Usage in components:
import { TurfAPI, BookingAPI, AuthAPI } from '../services/api';

// Login
const response = await AuthAPI.login({ phone, password });

// Get turfs
const turfs = await TurfAPI.listTurfs({ city: 'Vadodara' });

// Create booking
const booking = await BookingAPI.createBooking(bookingData);
```

## Backend API Endpoints Required

### Authentication
- `POST /register` - User registration
- `POST /login` - User login
- `POST /verify-otp` - OTP verification
- `GET /profile` - Get user profile
- `PUT /profile` - Update profile
- `POST /change-password` - Change password

### Turfs
- `GET /api/turfs` - List all turfs (with filters)
- `GET /api/turfs/:id` - Get turf details
- `GET /api/turfs/:id/availability` - Check availability
- `GET /api/turfs/by-city/:city` - Get turfs in city
- `POST /api/turfs/:id/rate` - Rate a turf

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user bookings
- `GET /api/bookings/:id` - Get booking details
- `POST /api/bookings/:id/cancel` - Cancel booking
- `POST /api/bookings/:id/reschedule` - Reschedule booking

### Payments
- `POST /api/payments/initiate` - Initiate payment
- `POST /api/payments/verify` - Verify payment
- `GET /api/payments` - Payment history

### Favorites
- `POST /api/favorites` - Add favorite
- `DELETE /api/favorites/:id` - Remove favorite
- `GET /api/favorites` - Get all favorites

### Utilities
- `GET /health` - Health check
- `GET /api/cities` - Get all cities
- `GET /api/sports` - Get all sports

## Environment Configuration

### Development (.env)
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENV=development
REACT_APP_DEBUG=true
```

### Production (.env.production)
```
REACT_APP_API_URL=
REACT_APP_ENV=production
REACT_APP_DEBUG=false
```

## Running in Production

After building the React app:

```bash
# Backend serves:
# - Admin dashboard at /admin
# - Customer app at /
# - All APIs at /api/*

python server.py
```

Access:
- Customer app: `http://localhost:5000/`
- Admin dashboard: `http://localhost:5000/admin`
- API: `http://localhost:5000/api/*`

## Key Features Implemented

✅ Modular API service layer  
✅ Environment-based configuration  
✅ JWT authentication ready  
✅ Token management  
✅ Error handling & logging  
✅ Production build optimization  
✅ CORS handling  
✅ Input validation  

## Next Steps

1. **Phase 1 Testing**: Run React dev + Flask backend, test all auth flows
2. **Implement Backend Endpoints**: Add all API endpoints listed above
3. **Database Integration**: Connect to existing MySQL database
4. **Production Build**: Build React and verify Flask serves it
5. **End-to-End Testing**: Test complete user flows
6. **Deployment**: Set up production environment

## Troubleshooting

### CORS Issues
- Check Flask CORS configuration
- Verify `ALLOWED_ORIGINS` in .env

### 404 in Production
- Ensure React build folder exists
- Check static folder path in Flask

### API Calls Failing
- Verify backend is running
- Check API_BASE_URL in browser console
- Check network tab for request details

## File Structure After Build

```
Frontend/Turf/turf-website/
├── build/
│   ├── index.html
│   ├── static/
│   │   ├── js/
│   │   ├── css/
│   │   └── media/
│   └── manifest.json
└── [source files]
```

Flask will serve the build folder as static files.
