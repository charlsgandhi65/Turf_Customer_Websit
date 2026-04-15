from flask import Flask, request, jsonify, send_from_directory, redirect
from flask_cors import CORS
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
import mysql.connector
from mysql.connector import pooling
import bcrypt
import jwt
import os
import re
import logging
from datetime import datetime, timedelta
from functools import wraps
from dotenv import load_dotenv
from email_validator import validate_email, EmailNotValidError

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('server.log'),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)

# Frontend paths
ADMIN_FRONTEND_PATH = os.path.join(os.path.dirname(__file__), '..', 'Frontend', 'playindia-website')
CUSTOMER_FRONTEND_PATH = os.path.join(os.path.dirname(__file__), '..', 'Frontend', 'Turf', 'turf-website', 'build')

# Use admin frontend as main static folder (for backward compatibility)
app = Flask(__name__, static_folder=ADMIN_FRONTEND_PATH, static_url_path='/admin-static')

# Configuration from environment variables
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev-secret-key-change-in-production')
app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'dev-jwt-secret-change-in-production')
app.config['RATELIMIT_ENABLED'] = False

# CORS Configuration - Allow all origins for development
allowed_origins = os.getenv('ALLOWED_ORIGINS', '*').split(',')
CORS(app, resources={r"/*": {"origins": allowed_origins, "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"], "allow_headers": ["Content-Type", "Authorization"]}})

# Rate Limiter Configuration
limiter = Limiter(
    app=app,
    key_func=get_remote_address,
    default_limits=[],
    storage_uri="memory://"
)

# MySQL Connection Pool
try:
    connection_pool = pooling.MySQLConnectionPool(
        pool_name="turf_pool",
        pool_size=5,
        pool_reset_session=True,
        host=os.getenv('DB_HOST', 'localhost'),
        user=os.getenv('DB_USER', 'root'),
        password=os.getenv('DB_PASSWORD', ''),
        database=os.getenv('DB_NAME', 'turf')
    )
    logger.info("Database connection pool created successfully")
except Exception as e:
    logger.error(f"Error creating database connection pool: {str(e)}")
    raise


# -------------------------------
# Database Helper Functions
# -------------------------------
def get_db_connection():
    """Get a connection from the pool"""
    try:
        return connection_pool.get_connection()
    except Exception as e:
        logger.error(f"Error getting database connection: {str(e)}")
        raise


# -------------------------------
# Validation Functions
# -------------------------------
def validate_phone(phone):
    """Validate phone number (10 digits)"""
    if not phone or not isinstance(phone, str):
        return False
    # Allow formats: 1234567890 or +911234567890
    pattern = r'^(\+91)?[6-9]\d{9}$'
    return bool(re.match(pattern, phone))


def validate_password_strength(password):
    """Validate password strength"""
    if not password or len(password) < 8:
        return False, "Password must be at least 8 characters long"
    if not re.search(r'[A-Z]', password):
        return False, "Password must contain at least one uppercase letter"
    if not re.search(r'[a-z]', password):
        return False, "Password must contain at least one lowercase letter"
    if not re.search(r'\d', password):
        return False, "Password must contain at least one digit"
    return True, "Password is valid"


def validate_email_format(email):
    """Validate email format"""
    try:
        validate_email(email)
        return True
    except EmailNotValidError:
        return False


# -------------------------------
# JWT Token Functions
# -------------------------------
def generate_token(user_id):
    """Generate JWT token"""
    try:
        payload = {
            'user_id': user_id,
            'exp': datetime.utcnow() + timedelta(days=7),
            'iat': datetime.utcnow()
        }
        token = jwt.encode(payload, app.config['JWT_SECRET_KEY'], algorithm='HS256')
        return token
    except Exception as e:
        logger.error(f"Error generating token: {str(e)}")
        return None


def token_required(f):
    """Decorator to require JWT token"""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        
        if not token:
            return jsonify({'error': 'Token is missing'}), 401
        
        try:
            # Remove 'Bearer ' prefix if present
            if token.startswith('Bearer '):
                token = token[7:]
            
            data = jwt.decode(token, app.config['JWT_SECRET_KEY'], algorithms=['HS256'])
            current_user_id = data['user_id']
        except jwt.ExpiredSignatureError:
            return jsonify({'error': 'Token has expired'}), 401
        except jwt.InvalidTokenError:
            return jsonify({'error': 'Invalid token'}), 401
        
        return f(current_user_id, *args, **kwargs)
    
    return decorated


# -------------------------------
# Register User API
# -------------------------------
@app.route('/register', methods=['POST'])
@limiter.limit("5 per minute")
def register():
    """Register a new user"""
    try:
        # Validate request content type
        if not request.is_json:
            return jsonify({"error": "Content-Type must be application/json"}), 400
        
        data = request.json
        
        # Validate required fields
        required_fields = ['phone', 'password', 'user_type']
        missing_fields = [field for field in required_fields if not data.get(field)]
        
        if missing_fields:
            return jsonify({
                "error": f"Missing required fields: {', '.join(missing_fields)}"
            }), 400
        
        phone = data.get('phone').strip()
        password = data.get('password')
        user_type = data.get('user_type').strip()
        
        # Validate phone number
        if not validate_phone(phone):
            return jsonify({
                "error": "Invalid phone number. Must be 10 digits starting with 6-9"
            }), 400
        
        # Validate user type
        if user_type not in ['customer', 'operator', 'operator_admin', 'super_admin']:
            return jsonify({
                "error": "Invalid user_type. Must be 'customer', 'operator', 'operator_admin', or 'super_admin'"
            }), 400
        
        # Email validation based on user type
        email = data.get('email')
        
        if user_type in ['operator', 'operator_admin', 'super_admin']:
            if not email:
                return jsonify({
                    "error": "Email is required for operator, operator_admin, and super_admin"
                }), 400
            
            email = email.strip().lower()
            
            if not validate_email_format(email):
                return jsonify({"error": "Invalid email format"}), 400
        
        else:
            # Customer case (email optional)
            if email:
                email = email.strip().lower()
                if not validate_email_format(email):
                    return jsonify({"error": "Invalid email format"}), 400
            else:
                email = None
        
        # Validate password strength
        is_valid, message = validate_password_strength(password)
        if not is_valid:
            return jsonify({"error": message}), 400
        
        # Hash password
        hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
        
        # Get database connection from pool
        conn = get_db_connection()
        cursor = conn.cursor()
        
        try:
            # Check if user already exists
            if email:
                cursor.execute("SELECT user_id FROM user WHERE phone = %s OR email = %s", (phone, email))
            else:
                cursor.execute("SELECT user_id FROM user WHERE phone = %s", (phone,))
            existing_user = cursor.fetchone()
            
            if existing_user:
                return jsonify({
                    "error": "User with this phone number or email already exists"
                }), 409
            
            # Insert new user
            query = """
                INSERT INTO user (phone, email, password_hash, user_type)
                VALUES (%s, %s, %s, %s)
            """
            values = (phone, email, hashed_password.decode('utf-8'), user_type)
            
            cursor.execute(query, values)
            conn.commit()
            
            logger.info(f"New user registered: {email if email else phone}")
            
            return jsonify({
                "message": "User registered successfully",
                "user_type": user_type
            }), 201
            
        finally:
            cursor.close()
            conn.close()
            
    except Exception as e:
        logger.error(f"Error in register endpoint: {str(e)}")
        return jsonify({"error": "An internal error occurred"}), 500


# -------------------------------
# Login API
# -------------------------------
@app.route('/login', methods=['POST'])
@limiter.limit("10 per minute")
def login():
    """Authenticate user and return JWT token"""
    try:
        # Validate request content type
        if not request.is_json:
            return jsonify({"error": "Content-Type must be application/json"}), 400
        
        data = request.json
        
        # Validate required fields
        if not data.get('phone') or not data.get('password'):
            return jsonify({"error": "Phone and password are required"}), 400
        
        phone = data.get('phone').strip()
        password = data.get('password')
        
        # Validate phone format
        if not validate_phone(phone):
            return jsonify({"error": "Invalid phone number format"}), 400
        
        # Get database connection from pool
        conn = get_db_connection()
        cursor = conn.cursor()
        
        try:
            query = "SELECT user_id, password_hash, user_type, email FROM user WHERE phone = %s"
            cursor.execute(query, (phone,))
            user = cursor.fetchone()
            
            if not user:
                logger.warning(f"Failed login attempt for phone: {phone}")
                return jsonify({"error": "Invalid credentials"}), 401
            
            user_id, stored_hash, user_type, email = user
            
            # Check password
            if not bcrypt.checkpw(password.encode('utf-8'), stored_hash.encode('utf-8')):
                logger.warning(f"Failed login attempt for phone: {phone}")
                return jsonify({"error": "Invalid credentials"}), 401
            
            # Generate JWT token
            token = generate_token(user_id)
            
            if not token:
                return jsonify({"error": "Error generating authentication token"}), 500
            
            logger.info(f"User logged in: {email if email else phone}")
            
            return jsonify({
                "message": "Login successful",
                "token": token,
                "user_id": user_id,
                "user_type": user_type
            }), 200
            
        finally:
            cursor.close()
            conn.close()
            
    except Exception as e:
        logger.error(f"Error in login endpoint: {str(e)}")
        return jsonify({"error": "An internal error occurred"}), 500


# -------------------------------
# Operations Admin Login API
# -------------------------------
@app.route('/admin-login', methods=['POST'])
@limiter.limit("10 per minute")
def admin_login():
    """
    Authenticate Super Admin and return JWT token
    Joins admin_profile, user, and admin_role_mapping tables
    """
    try:
        # Validate request content type
        if not request.is_json:
            return jsonify({"error": "Content-Type must be application/json"}), 400
        
        data = request.json
        
        # Accept both 'admin_username' and 'phone' for login
        identifier = data.get('admin_username') or data.get('phone')
        password = data.get('password')
        
        # Validate required fields
        if not identifier or not password:
            return jsonify({"error": "Admin username/phone and password are required"}), 400
        
        # Get database connection from pool
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        try:
            # Query: admin_profile → user → admin_role_mapping
            query = """
                SELECT 
                    u.user_id, 
                    u.phone,
                    u.email,
                    u.password_hash, 
                    u.user_type,
                    u.created_at,
                    ap.admin_username,
                    ap.is_active as admin_is_active,
                    arm.role_id
                FROM admin_profile ap
                JOIN user u ON ap.user_id = u.user_id
                LEFT JOIN admin_role_mapping arm ON ap.user_id = arm.user_id
                WHERE ap.admin_username = %s OR u.phone = %s
                LIMIT 1
            """
            cursor.execute(query, (identifier, identifier))
            result = cursor.fetchone()
            
            if not result:
                logger.warning(f"Failed admin login attempt for identifier: {identifier}")
                return jsonify({"error": "Invalid credentials or admin account not found"}), 401
            
            user_id = result['user_id']
            stored_hash = result['password_hash']
            phone = result['phone']
            email = result['email']
            user_type = result['user_type']
            created_at = result['created_at']
            admin_username = result['admin_username']
            admin_is_active = result['admin_is_active']
            role_id = result['role_id']
            
            # Check if admin is active
            if not admin_is_active:
                logger.warning(f"Inactive admin login attempt: {identifier}")
                return jsonify({"error": "Admin account is deactivated"}), 403
            
            # Verify password
            try:
                # Handle both hashed and plain passwords (for testing)
                if isinstance(stored_hash, str):
                    is_valid = bcrypt.checkpw(password.encode('utf-8'), stored_hash.encode('utf-8'))
                else:
                    is_valid = bcrypt.checkpw(password.encode('utf-8'), stored_hash)
            except Exception as pw_error:
                logger.error(f"Password verification error: {str(pw_error)}")
                return jsonify({"error": "Invalid credentials"}), 401
            
            if not is_valid:
                logger.warning(f"Failed admin login - invalid password for: {identifier}")
                return jsonify({"error": "Invalid credentials"}), 401
            
            # Generate JWT token
            token = generate_token(user_id)
            
            if not token:
                return jsonify({"error": "Error generating authentication token"}), 500
            
            logger.info(f"Admin logged in: {admin_username} (user_id: {user_id})")
            
            return jsonify({
                "message": "Login successful",
                "token": token,
                "user_id": user_id,
                "admin_username": admin_username,
                "phone": phone,
                "email": email,
                "user_type": user_type,
                "role_id": role_id,
                "created_at": created_at.isoformat() if created_at else None
            }), 200
            
        finally:
            cursor.close()
            conn.close()
            
    except Exception as e:
        logger.error(f"Error in admin-login endpoint: {str(e)}")
        return jsonify({"error": "An internal error occurred"}), 500


# -------------------------------
# Dashboard Stats API
# -------------------------------
@app.route('/dashboard-stats', methods=['GET'])
def get_dashboard_stats():
    """Get dashboard statistics including total revenue and platform earnings from turf_payment"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        try:
            # Get total revenue (sum of gross_amount from turf_payment)
            cursor.execute("SELECT COALESCE(SUM(gross_amount), 0) FROM turf_payment")
            total_revenue = cursor.fetchone()[0]
            
            # Get platform earnings (sum of platform_fee from turf_payment)
            cursor.execute("SELECT COALESCE(SUM(platform_fee), 0) FROM turf_payment")
            platform_earnings = cursor.fetchone()[0]
            
            return jsonify({
                "total_revenue": float(total_revenue) if total_revenue else 0,
                "platform_earnings": float(platform_earnings) if platform_earnings else 0
            }), 200
            
        finally:
            cursor.close()
            conn.close()
            
    except Exception as e:
        logger.error(f"Error in dashboard-stats endpoint: {str(e)}")
        return jsonify({"error": "An internal error occurred"}), 500


# -------------------------------
# Protected Route Example
# -------------------------------
@app.route('/profile', methods=['GET'])
@token_required
def get_profile(current_user_id):
    """Get user profile (protected route)"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        try:
            query = "SELECT user_id, phone, email, user_type FROM user WHERE user_id = %s"
            cursor.execute(query, (current_user_id,))
            user = cursor.fetchone()
            
            if not user:
                return jsonify({"error": "User not found"}), 404
            
            user_id, phone, email, user_type = user
            
            return jsonify({
                "user_id": user_id,
                "phone": phone,
                "email": email,
                "user_type": user_type
            }), 200
            
        finally:
            cursor.close()
            conn.close()
            
    except Exception as e:
        logger.error(f"Error in profile endpoint: {str(e)}")
        return jsonify({"error": "An internal error occurred"}), 500


# -------------------------------
# Create Operations Admin API
# -------------------------------
@app.route('/create-admin', methods=['POST'])
@limiter.limit("5 per minute")
def create_admin():
    """
    Create a new Operations Admin
    Inserts into: user, admin_profile, admin_role_mapping tables
    Sets role_id to 0 (OPERATIONS_ADMIN)
    """
    try:
        # Validate request content type
        if not request.is_json:
            return jsonify({"error": "Content-Type must be application/json"}), 400
        
        data = request.json
        
        # Validate required fields
        required_fields = ['email', 'phone', 'password', 'admin_username']
        missing_fields = [field for field in required_fields if not data.get(field)]
        
        if missing_fields:
            return jsonify({
                "error": f"Missing required fields: {', '.join(missing_fields)}"
            }), 400
        
        email = data.get('email').strip().lower()
        phone = data.get('phone').strip()
        password = data.get('password')
        admin_username = data.get('admin_username').strip()
        
        # Validate email format
        if not validate_email_format(email):
            return jsonify({"error": "Invalid email format"}), 400
        
        # Validate phone number
        if not validate_phone(phone):
            return jsonify({
                "error": "Invalid phone number. Must be 10 digits starting with 6-9"
            }), 400
        
        # Validate admin_username length
        if len(admin_username) < 4 or len(admin_username) > 50:
            return jsonify({
                "error": "Admin username must be between 4 and 50 characters"
            }), 400
        
        # Validate password strength
        is_valid, message = validate_password_strength(password)
        if not is_valid:
            return jsonify({"error": message}), 400
        
        # Hash password
        hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
        
        # Get database connection from pool
        conn = get_db_connection()
        cursor = conn.cursor()
        
        try:
            # Check if user already exists (email or phone)
            cursor.execute(
                "SELECT user_id FROM user WHERE phone = %s OR email = %s", 
                (phone, email)
            )
            existing_user = cursor.fetchone()
            
            if existing_user:
                return jsonify({
                    "error": "User with this phone number or email already exists"
                }), 409
            
            # Check if admin_username already exists
            cursor.execute(
                "SELECT user_id FROM admin_profile WHERE admin_username = %s",
                (admin_username,)
            )
            existing_username = cursor.fetchone()
            
            if existing_username:
                return jsonify({
                    "error": "Admin username already exists. Please choose a different username."
                }), 409
            
            # 1. Insert into user table
            user_query = """
                INSERT INTO user (email, phone, password_hash, user_type, is_active)
                VALUES (%s, %s, %s, 'ADMIN', 1)
            """
            cursor.execute(user_query, (email, phone, hashed_password.decode('utf-8')))
            
            # Get the auto-generated user_id
            user_id = cursor.lastrowid
            
            # 2. Insert into admin_profile table
            profile_query = """
                INSERT INTO admin_profile (user_id, admin_username, is_active)
                VALUES (%s, %s, 1)
            """
            cursor.execute(profile_query, (user_id, admin_username))
            
            # 3. Insert into admin_role_mapping table (role_id=0 for OPERATIONS_ADMIN)
            role_mapping_query = """
                INSERT INTO admin_role_mapping (user_id, admin_username, role_id)
                VALUES (%s, %s, 0)
            """
            cursor.execute(role_mapping_query, (user_id, admin_username))
            
            # Commit transaction
            conn.commit()
            
            logger.info(f"New operations admin created: {admin_username} (user_id: {user_id})")
            
            return jsonify({
                "message": "Operations admin created successfully",
                "user_id": user_id,
                "admin_username": admin_username
            }), 201
            
        except Exception as e:
            # Rollback transaction on error
            conn.rollback()
            logger.error(f"Error creating admin: {str(e)}")
            raise
            
        finally:
            cursor.close()
            conn.close()
            
    except Exception as e:
        logger.error(f"Error in create-admin endpoint: {str(e)}")
        return jsonify({"error": "An internal error occurred"}), 500


# -------------------------------
# Settlements API
# -------------------------------
@app.route('/api/settlements', methods=['GET'])
def get_settlements():
    """Get all settlements with operator details for approval page"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        try:
            # Get filter parameters
            status_filter = request.args.get('status', 'all')  # all, pending, approved, rejected
            
            # Build query to join turf_settlement with operator_profile
            query = """
                SELECT 
                    ts.settlement_id,
                    ts.operator_id,
                    ts.period_start_date,
                    ts.period_end_date,
                    ts.total_operator_amount,
                    ts.total_platform_fee,
                    ts.number_of_payments,
                    ts.settlement_status,
                    ts.approval_status,
                    ts.settled_at,
                    ts.payout_reference_id,
                    ts.payout_method,
                    ts.created_at,
                    op.operator_username,
                    op.settlement_cycle,
                    op.settlement_day
                FROM turf_settlement ts
                LEFT JOIN operator_profile op ON ts.operator_id = op.user_id
            """
            
            # Add status filter if specified
            if status_filter != 'all':
                query += " WHERE ts.approval_status = %s"
                cursor.execute(query + " ORDER BY ts.created_at DESC", (status_filter.upper(),))
            else:
                cursor.execute(query + " ORDER BY ts.created_at DESC")
            
            settlements = cursor.fetchall()
            
            # Process settlements to calculate due dates and format data
            processed_settlements = []
            for settlement in settlements:
                # Calculate due date based on settlement_day
                due_date = None
                if settlement['settlement_day'] and settlement['period_end_date']:
                    # Due date is settlement_day days after period_end_date
                    try:
                        settlement_day = int(settlement['settlement_day'])
                        due_date = settlement['period_end_date'] + timedelta(days=settlement_day)
                    except (ValueError, TypeError):
                        due_date = settlement['period_end_date']
                
                # Format period string
                period_str = ""
                if settlement['period_start_date'] and settlement['period_end_date']:
                    start = settlement['period_start_date']
                    end = settlement['period_end_date']
                    if start.month == end.month and start.year == end.year:
                        period_str = f"{start.strftime('%b')} {start.day}-{end.day}, {start.year}"
                    else:
                        period_str = f"{start.strftime('%b %d')} - {end.strftime('%b %d, %Y')}"
                
                processed_settlements.append({
                    'id': f"SET-{settlement['settlement_id']}",
                    'settlementId': settlement['settlement_id'],
                    'operatorId': settlement['operator_id'],
                    'operatorName': settlement['operator_username'] or 'Unknown Operator',
                    'period': period_str,
                    'periodStartDate': settlement['period_start_date'].isoformat() if settlement['period_start_date'] else None,
                    'periodEndDate': settlement['period_end_date'].isoformat() if settlement['period_end_date'] else None,
                    'amount': float(settlement['total_operator_amount']) if settlement['total_operator_amount'] else 0,
                    'platformFee': float(settlement['total_platform_fee']) if settlement['total_platform_fee'] else 0,
                    'numberOfPayments': settlement['number_of_payments'],
                    'settlementStatus': settlement['settlement_status'],
                    'approvalStatus': settlement['approval_status'],
                    'dueDate': due_date.isoformat() if due_date else None,
                    'settlementCycle': settlement['settlement_cycle'],
                    'settledAt': settlement['settled_at'].isoformat() if settlement['settled_at'] else None,
                    'payoutReferenceId': settlement['payout_reference_id'],
                    'payoutMethod': settlement['payout_method'],
                    'createdAt': settlement['created_at'].isoformat() if settlement['created_at'] else None
                })
            
            return jsonify({
                'success': True,
                'settlements': processed_settlements,
                'count': len(processed_settlements)
            }), 200
            
        finally:
            cursor.close()
            conn.close()
            
    except Exception as e:
        logger.error(f"Error in get_settlements endpoint: {str(e)}")
        return jsonify({"error": "An internal error occurred", "details": str(e)}), 500


@app.route('/api/settlements/<int:settlement_id>/approve', methods=['POST'])
def approve_settlement(settlement_id):
    """Approve a settlement"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        try:
            # Update the approval_status to APPROVED
            cursor.execute("""
                UPDATE turf_settlement 
                SET approval_status = 'APPROVED', updated_at = NOW()
                WHERE settlement_id = %s
            """, (settlement_id,))
            
            conn.commit()
            
            if cursor.rowcount == 0:
                return jsonify({"error": "Settlement not found"}), 404
            
            return jsonify({
                'success': True,
                'message': f'Settlement {settlement_id} approved successfully'
            }), 200
            
        finally:
            cursor.close()
            conn.close()
            
    except Exception as e:
        logger.error(f"Error approving settlement: {str(e)}")
        return jsonify({"error": "An internal error occurred"}), 500


@app.route('/api/settlements/<int:settlement_id>/reject', methods=['POST'])
def reject_settlement(settlement_id):
    """Reject a settlement"""
    try:
        data = request.get_json()
        reason = data.get('reason', '') if data else ''
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        try:
            # Update the approval_status to REJECTED
            cursor.execute("""
                UPDATE turf_settlement 
                SET approval_status = 'REJECTED', updated_at = NOW()
                WHERE settlement_id = %s
            """, (settlement_id,))
            
            conn.commit()
            
            if cursor.rowcount == 0:
                return jsonify({"error": "Settlement not found"}), 404
            
            return jsonify({
                'success': True,
                'message': f'Settlement {settlement_id} rejected successfully'
            }), 200
            
        finally:
            cursor.close()
            conn.close()
            
    except Exception as e:
        logger.error(f"Error rejecting settlement: {str(e)}")
        return jsonify({"error": "An internal error occurred"}), 500


# -------------------------------
# Health Check Endpoint
# -------------------------------
@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    try:
        # Test database connection
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT 1")
        cursor.fetchone()
        cursor.close()
        conn.close()
        
        return jsonify({
            "status": "healthy",
            "database": "connected"
        }), 200
    except Exception as e:
        logger.error(f"Health check failed: {str(e)}")
        return jsonify({
            "status": "unhealthy",
            "database": "disconnected"
        }), 503


# ──────────────────────────────
# Frontend Serving Routes
# ──────────────────────────────

# Customer App (React)
@app.route('/')
def serve_customer_index():
    """Serve the customer app (React build)"""
    customer_build_index = os.path.join(CUSTOMER_FRONTEND_PATH, 'index.html')
    if os.path.exists(customer_build_index):
        return send_from_directory(CUSTOMER_FRONTEND_PATH, 'index.html')
    else:
        logger.warning("Customer app build not found. Run 'npm run build' in Frontend/Turf/turf-website/")
        return jsonify({
            "message": "PlayIndia Customer App",
            "status": "development_mode",
            "build_needed": True
        }), 200


@app.route('/static/<path:filename>')
def serve_customer_static(filename):
    """Serve customer app static files"""
    return send_from_directory(os.path.join(CUSTOMER_FRONTEND_PATH, 'static'), filename)


# Admin Dashboard
@app.route('/admin')
def serve_admin():
    """Redirect to canonical admin path with trailing slash"""
    return redirect('/admin/')


@app.route('/admin/')
def serve_admin_index():
    """Serve admin dashboard index"""
    return send_from_directory(ADMIN_FRONTEND_PATH, 'super_admin_login.html')


@app.route('/admin/<path:path>')
def serve_admin_file(path):
    """Serve admin static files"""
    try:
        return send_from_directory(ADMIN_FRONTEND_PATH, path)
    except:
        return send_from_directory(ADMIN_FRONTEND_PATH, 'super_admin_login.html')


# Customer App Catch-all (React routing)
@app.route('/<path:path>')
def serve_static(path):
    """Serve customer app for all non-API routes"""
    if any(path.startswith(r) for r in ['api/', 'health', 'register', 'login', 'verify-otp', 'profile', 'admin-login', 'create-admin', 'change-password']):
        return {"error": "Not found"}, 404
    
    customer_build_index = os.path.join(CUSTOMER_FRONTEND_PATH, 'index.html')
    if os.path.exists(customer_build_index):
        return send_from_directory(CUSTOMER_FRONTEND_PATH, 'index.html')
    else:
        return send_from_directory(ADMIN_FRONTEND_PATH, 'super_admin_login.html')


# -------------------------------
# Error Handlers
# -------------------------------
@app.errorhandler(404) 
def not_found(error):
    # Check if it's an API request
    if request.path.startswith('/api/') or any(request.path.startswith(f'/{r}') for r in ['register', 'login', 'admin-login', 'profile', 'health', 'create-admin', 'change-password', 'verify-otp']):
        return jsonify({"error": "Endpoint not found"}), 404
    # Otherwise serve the customer app
    customer_build_index = os.path.join(CUSTOMER_FRONTEND_PATH, 'index.html')
    if os.path.exists(customer_build_index):
        return send_from_directory(CUSTOMER_FRONTEND_PATH, 'index.html'), 200
    # Fallback to admin
    return send_from_directory(ADMIN_FRONTEND_PATH, 'super_admin_login.html'), 200


@app.errorhandler(405)
def method_not_allowed(error):
    return jsonify({"error": "Method not allowed"}), 405


@app.errorhandler(500)
def internal_error(error):
    logger.error(f"Internal server error: {str(error)}")
    return jsonify({"error": "Internal server error"}), 500


@app.errorhandler(429)
def ratelimit_handler(e):
    return jsonify({"error": "Rate limit exceeded. Please try again later."}), 429


# -------------------------------
# Run Server
# -------------------------------
if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    debug = os.getenv('DEBUG', 'True').lower() == 'true'  # Auto-reload enabled
    
    logger.info(f"Starting server on port {port} (debug={debug})")
    app.run(host='0.0.0.0', port=port, debug=debug)