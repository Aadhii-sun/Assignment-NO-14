# Code Documentation - CRM Application

## 📚 Detailed Code Explanation

This document provides in-depth explanations of key code sections, design decisions, and implementation details.

---

## Backend Architecture

### 1. Server Configuration (server.js)

```javascript
require('dotenv').config();
```
**Purpose:** Loads environment variables from `.env` file into `process.env`

```javascript
const app = express();
connectDB();
```
**Purpose:** Creates Express application instance and establishes MongoDB connection

**Middleware Stack:**
```javascript
app.use(helmet());        // Adds security headers (XSS protection, etc.)
app.use(morgan('dev'));   // Logs HTTP requests in development format
app.use(cors({            // Enables cross-origin requests
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(cookieParser());  // Parses cookies from request headers
app.use(express.json());  // Parses JSON request bodies
```

**Error Handling:**
```javascript
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    msg: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});
```
**Purpose:** Global error handler that catches all errors and sends appropriate responses

---

### 2. Database Connection (config/db.js)

```javascript
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(err.message);
    process.exit(1);  // Exit process with failure
  }
};
```

**Key Points:**
- Uses async/await for cleaner asynchronous code
- `useNewUrlParser` and `useUnifiedTopology` are MongoDB driver options
- Exits process if connection fails (prevents running without database)
- Logs connection host for debugging

---

### 3. User Model (models/User.js)

```javascript
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'user'], default: 'user' },
}, { timestamps: true });
```

**Design Decisions:**
- `email` is unique to prevent duplicate accounts
- `lowercase: true` ensures email consistency (Test@example.com → test@example.com)
- `enum` restricts role to specific values
- `timestamps: true` automatically adds `createdAt` and `updatedAt` fields
- Password is stored as hashed string (never plain text)

---

### 4. Customer Model (models/Customer.js)

```javascript
const CustomerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  company: { type: String },
  email: { type: String, required: true },
  phone: { type: String },
  notes: { type: String },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });
```

**Key Points:**
- `owner` field links customer to user (relationship)
- `ref: 'User'` enables population (joining data)
- Only `name` and `email` are required
- Other fields are optional for flexibility

---

### 5. Authentication Controller (controllers/authController.js)

#### Register Function

```javascript
exports.register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
```
**Purpose:** Validates request data using express-validator

```javascript
  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(password, salt);
```
**Purpose:** 
- Generates a salt (random string) with 10 rounds
- Hashes password with salt for security
- Higher rounds = more secure but slower

```javascript
  const payload = { user: { id: user.id, role: user.role } };
  jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' }, (err, token) => {
    if (err) throw err;
    res.json({ token });
  });
```
**Purpose:**
- Creates JWT payload with user ID and role
- Signs token with secret key
- Sets 7-day expiration
- Returns token to client

#### Login Function

```javascript
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });
```
**Purpose:** Compares plain text password with hashed password securely

---

### 6. Customer Controller (controllers/customerController.js)

#### Create Customer

```javascript
exports.createCustomer = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const newCustomer = new Customer({ ...req.body, owner: req.user.id });
    const customer = await newCustomer.save();
    res.json(customer);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
```

**Key Points:**
- Spreads request body (`...req.body`) to copy all fields
- Adds `owner` field from authenticated user (`req.user.id`)
- Returns created customer with MongoDB-generated `_id`

#### Get Customers

```javascript
exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({ owner: req.user.id }).sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
```

**Key Points:**
- Filters by `owner` to ensure user isolation
- Sorts by `createdAt` descending (newest first)
- Returns array of customers

#### Update Customer

```javascript
  Object.assign(customer, req.body);
  await customer.save();
```
**Purpose:** 
- `Object.assign()` merges request body into customer object
- Only updates provided fields (partial update)
- `save()` triggers validation and updates database

#### Delete Customer

```javascript
  await Customer.deleteOne({ _id: req.params.id });
```
**Purpose:** 
- Uses `deleteOne()` instead of deprecated `remove()`
- Deletes by ID
- More efficient than finding then deleting

---

### 7. Authentication Middleware (middlewares/authMiddleware.js)

```javascript
function auth(req, res, next) {
  const cookieToken = req.cookies?.token;
  const authHeader = req.headers.authorization;
  
  let token = cookieToken;
  if (!token && authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  }
```

**Purpose:**
- Checks for token in cookies first (more secure)
- Falls back to Authorization header
- Extracts token from "Bearer <token>" format

```javascript
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token is not valid' });
  }
```

**Purpose:**
- Verifies token signature and expiration
- Decodes payload and attaches to request
- Calls `next()` to proceed to route handler
- Returns 401 if token is invalid

---

### 8. Route Definitions

#### Auth Routes (routes/auth.js)

```javascript
router.post(
  '/register',
  [
    check('name', 'Name is required').notEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password min 6 chars').isLength({ min: 6 }),
  ],
  authController.register
);
```

**Purpose:**
- Defines POST route for registration
- Adds validation middleware before controller
- Validates: name exists, email format, password length
- Passes to controller if validation succeeds

#### Customer Routes (routes/customers.js)

```javascript
router.post('/', [auth, check('name', 'Name required').notEmpty(), ...], customerController.createCustomer);
router.get('/', auth, customerController.getCustomers);
router.put('/:id', auth, customerController.updateCustomer);
router.delete('/:id', auth, customerController.deleteCustomer);
```

**Key Points:**
- All routes require authentication (`auth` middleware)
- POST route has additional validation
- `:id` is a route parameter (accessible via `req.params.id`)
- Middleware executes left to right

---

## Frontend Architecture

### 1. Main Entry Point (main.jsx)

```javascript
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
```

**Purpose:**
- `createRoot()` is React 18+ API for rendering
- `StrictMode` enables additional checks in development
- `BrowserRouter` enables client-side routing
- Renders into `<div id="root">` in index.html

---

### 2. App Component (App.jsx)

```javascript
<Routes>
  <Route path="/" element={<Navigate to="/login" replace />} />
  <Route path="/signup" element={<Signup />} />
  <Route path="/login" element={<Login />} />
  <Route
    path="/dashboard"
    element={
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    }
  />
  <Route path="*" element={<h2>404 — Page not found</h2>} />
</Routes>
```

**Key Points:**
- Root path redirects to login
- Dashboard is wrapped in ProtectedRoute
- `*` catches all unmatched routes (404)
- `replace` prevents back button to root

---

### 3. API Configuration (api/api.js)

```javascript
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});
```

**Purpose:**
- Creates axios instance with base URL
- Uses Vite environment variable or default
- Sets default headers for all requests

```javascript
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

**Purpose:**
- Request interceptor runs before every request
- Automatically attaches token if it exists
- No need to manually add token in each component

---

### 4. Protected Route Component (ProtectedRoute.jsx)

```javascript
export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
}
```

**Purpose:**
- Checks for token in localStorage
- Renders children (Dashboard) if token exists
- Redirects to login if no token
- Simple but effective route protection

---

### 5. Login Component (Login.jsx)

#### State Management

```javascript
const [form, setForm] = useState({ email: '', password: '' });
const [loading, setLoading] = useState(false);
const [error, setError] = useState('');
```

**Purpose:**
- `form` holds input values
- `loading` shows loading state
- `error` holds error message

#### Form Handling

```javascript
const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
  setError('');
};
```

**Purpose:**
- Spreads existing form state
- Updates specific field using computed property name
- Clears error when user types

#### Submit Handler

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setLoading(true);
  
  try {
    const res = await API.post('/auth/login', form);
    localStorage.setItem('token', res.data.token);
    navigate('/dashboard');
  } catch (err) {
    const errorMsg = err.response?.data?.msg || 'Login failed';
    setError(errorMsg);
  } finally {
    setLoading(false);
  }
};
```

**Key Points:**
- `e.preventDefault()` stops form submission
- Sets loading state before API call
- Stores token on success
- Navigates to dashboard
- Catches and displays errors
- `finally` ensures loading is reset

---

### 6. Signup Component (Signup.jsx)

#### Client-Side Validation

```javascript
const validateForm = () => {
  const newErrors = {};
  
  if (!form.name.trim()) {
    newErrors.name = 'Name is required';
  }
  
  if (!form.email.trim()) {
    newErrors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    newErrors.email = 'Invalid email format';
  }
  
  if (!form.password) {
    newErrors.password = 'Password is required';
  } else if (form.password.length < 6) {
    newErrors.password = 'Password must be at least 6 characters';
  }
  
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

**Purpose:**
- Validates all fields before submission
- Uses regex for email validation
- Checks password length
- Returns true if no errors
- Sets errors state for display

---

### 7. Dashboard Component (Dashboard.jsx)

#### Fetching User Data

```javascript
useEffect(() => {
  const fetchUser = async () => {
    try {
      const res = await API.get('/auth/me');
      setUser(res.data);
    } catch (err) {
      console.error('Failed to fetch user', err);
    }
  };
  
  fetchUser();
}, []);
```

**Purpose:**
- Runs once on component mount (empty dependency array)
- Fetches current user info
- Updates user state
- Displays in sidebar

#### Real-Time Statistics

```javascript
const updateStats = async () => {
  try {
    const res = await API.get('/customers');
    setStats({ total: res.data.length });
  } catch (err) {
    console.error('Failed to fetch stats');
  }
};

updateStats();
window.addEventListener('customer_changed', updateStats);
return () => window.removeEventListener('customer_changed', updateStats);
```

**Purpose:**
- Fetches customers to count them
- Listens for custom 'customer_changed' event
- Updates stats when customers change
- Cleanup function removes listener on unmount

---

### 8. Customer Form Component (CustomerForm.jsx)

#### Form Validation

```javascript
const validateForm = () => {
  const newErrors = {};
  
  if (!form.name.trim()) {
    newErrors.name = 'Name is required';
  }
  
  if (!form.email.trim()) {
    newErrors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    newErrors.email = 'Invalid email format';
  }
  
  if (form.phone && !/^[\d\s\-\+\(\)]+$/.test(form.phone)) {
    newErrors.phone = 'Invalid phone number format';
  }
  
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

**Purpose:**
- Validates required fields
- Phone is optional but validated if provided
- Regex allows: digits, spaces, dashes, plus, parentheses

#### Success Notification

```javascript
setSuccess(true);
window.dispatchEvent(new Event('customer_changed'));
setTimeout(() => setSuccess(false), 3000);
```

**Purpose:**
- Shows success message
- Dispatches custom event to update list
- Auto-hides message after 3 seconds

---

### 9. Customer List Component (CustomerList.jsx)

#### Inline Editing State

```javascript
const [editingId, setEditingId] = useState(null);
const [editForm, setEditForm] = useState({});
```

**Purpose:**
- `editingId` tracks which row is being edited
- `editForm` holds temporary edit values

#### Edit Functions

```javascript
const startEdit = (customer) => {
  setEditingId(customer._id);
  setEditForm({ ...customer });
};

const cancelEdit = () => {
  setEditingId(null);
  setEditForm({});
};

const saveEdit = async (id) => {
  try {
    const res = await API.put(`/customers/${id}`, editForm);
    setCustomers((prev) => prev.map((c) => (c._id === id ? res.data : c)));
    setEditingId(null);
    setEditForm({});
  } catch (err) {
    alert('Update failed');
  }
};
```

**Purpose:**
- `startEdit` copies customer data to edit form
- `cancelEdit` discards changes
- `saveEdit` sends PUT request and updates local state

#### Conditional Rendering

```javascript
{editingId === c._id ? (
  // Edit mode: show input fields
  <>
    <td><input name="name" value={editForm.name || ''} onChange={handleEditChange} /></td>
    ...
  </>
) : (
  // View mode: show data
  <>
    <td>{c.name}</td>
    ...
  </>
)}
```

**Purpose:**
- Renders different UI based on edit state
- Inline editing without modal
- Better UX for quick edits

---

## Design Patterns Used

### 1. MVC Pattern (Backend)
- **Model:** Mongoose schemas (User, Customer)
- **View:** JSON responses
- **Controller:** Business logic (authController, customerController)

### 2. Component-Based Architecture (Frontend)
- Reusable components (Login, Signup, Dashboard, etc.)
- Single Responsibility Principle
- Props for data flow

### 3. Middleware Pattern
- Express middleware for cross-cutting concerns
- Authentication middleware
- Validation middleware
- Error handling middleware

### 4. Repository Pattern
- Mongoose models abstract database operations
- Controllers don't directly interact with MongoDB

### 5. Interceptor Pattern
- Axios interceptors for request/response handling
- Automatic token attachment
- Centralized error handling

---

## Security Best Practices

### 1. Password Security
- ✅ Passwords hashed with bcrypt (10 rounds)
- ✅ Never stored in plain text
- ✅ Never returned in API responses

### 2. JWT Security
- ✅ Signed with secret key
- ✅ 7-day expiration
- ✅ Verified on every protected route

### 3. Input Validation
- ✅ Server-side validation with express-validator
- ✅ Client-side validation for UX
- ✅ Never trust client input

### 4. Authorization
- ✅ Owner-based access control
- ✅ Users can only access their own data
- ✅ Middleware checks authentication

### 5. HTTP Security
- ✅ Helmet for security headers
- ✅ CORS properly configured
- ✅ HTTPS recommended for production

---

## Performance Optimizations

### Backend
- ✅ Database indexing (email unique index)
- ✅ Efficient queries (filter by owner)
- ✅ Async/await for non-blocking operations

### Frontend
- ✅ React hooks for efficient re-renders
- ✅ Event-based updates (customer_changed)
- ✅ Conditional rendering
- ✅ Lazy loading potential (code splitting)

---

## Error Handling Strategy

### Backend
1. Try-catch blocks in all async functions
2. Validation errors return 400
3. Authentication errors return 401
4. Authorization errors return 403
5. Not found errors return 404
6. Server errors return 500
7. Global error handler catches unhandled errors

### Frontend
1. Try-catch in API calls
2. Display user-friendly error messages
3. Fallback to generic error message
4. Console.error for debugging
5. Loading states prevent multiple submissions

---

## Code Quality Practices

### 1. Consistent Naming
- camelCase for variables and functions
- PascalCase for components
- UPPER_CASE for constants

### 2. Comments
- Explain "why" not "what"
- Document complex logic
- API endpoint documentation

### 3. Code Organization
- Separate concerns (routes, controllers, models)
- Reusable components
- Single file per component

### 4. DRY Principle
- Axios instance for API calls
- Reusable validation functions
- Shared middleware

---

This documentation provides a comprehensive understanding of the codebase architecture, design decisions, and implementation details.
