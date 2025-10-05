# CRM Application - MERN Stack

## 📋 Assignment: Enhancing CRM Solutions with MERN Integration

A full-stack Customer Relationship Management (CRM) application built with the MERN stack (MongoDB, Express.js, React.js, and Node.js). This application demonstrates modern web development best practices including user authentication, CRUD operations, responsive design, and comprehensive error handling.

---

## 🎯 Objectives Achieved

✅ **User Authentication** - Secure registration and login with JWT tokens  
✅ **Database Connectivity** - MongoDB integration with Mongoose ODM  
✅ **RESTful API** - Express.js backend with proper routing and middleware  
✅ **Modern Frontend** - React.js with responsive TailwindCSS design  
✅ **CRUD Operations** - Complete Create, Read, Update, Delete functionality  
✅ **Input Validation** - Both client-side and server-side validation  
✅ **Error Handling** - Comprehensive error handling throughout the application  
✅ **Security** - Password hashing, JWT authentication, and security headers  

---

## 🏗️ Project Structure

```
Assignment NO 14 MERN/
│
├── backend/                    # Express.js Backend
│   ├── config/
│   │   └── db.js              # MongoDB connection configuration
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic (register, login, getCurrentUser)
│   │   └── customerController.js # Customer CRUD operations
│   ├── middlewares/
│   │   └── authMiddleware.js  # JWT token verification middleware
│   ├── models/
│   │   ├── User.js            # User schema (name, email, password, role)
│   │   └── Customer.js        # Customer schema (name, company, email, phone, notes)
│   ├── routes/
│   │   ├── auth.js            # Authentication routes
│   │   └── customers.js       # Customer routes
│   ├── .env                   # Environment variables
│   ├── package.json           # Backend dependencies
│   └── server.js              # Express server entry point
│
└── frontend/                   # React Frontend
    └── vite-project/
        ├── src/
        │   ├── api/
        │   │   └── api.js     # Axios configuration with interceptors
        │   ├── components/
        │   │   ├── Login.jsx           # Login page with validation
        │   │   ├── Signup.jsx          # Registration page with validation
        │   │   ├── Dashboard.jsx       # Main dashboard with sidebar
        │   │   ├── CustomerForm.jsx    # Add customer form with validation
        │   │   ├── CustomerList.jsx    # Customer table with edit/delete
        │   │   └── ProtectedRoute.jsx  # Route protection component
        │   ├── App.jsx        # Main app with routing
        │   ├── main.jsx       # React entry point
        │   └── index.css      # TailwindCSS styles
        ├── index.html
        ├── package.json       # Frontend dependencies
        └── vite.config.js     # Vite configuration
```

---

## 🛠️ Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **express-validator** - Input validation
- **helmet** - Security headers
- **morgan** - HTTP request logger
- **cors** - Cross-origin resource sharing

### Frontend
- **React.js 19** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **TailwindCSS** - Utility-first CSS framework

---

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB installation
- npm or yarn package manager

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   
   The `.env` file is already configured with:
   ```env
   MONGO_URI=mongodb+srv://adithyananimon9_db_user:Q5TYHBYrVkdVbRFk@demo2.vhl9ehj.mongodb.net/Assin-14?retryWrites=true&w=majority&appName=Demo2
   JWT_SECRET=adhi@123
   PORT=5000
   ```

4. **Start the backend server:**
   ```bash
   npm start
   ```
   
   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend/vite-project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   
   Frontend will run on `http://localhost:5173`

---

## 🔌 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |

**Register Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

**Login Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Customer Routes (`/api/customers`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/customers` | Create new customer | Yes |
| GET | `/api/customers` | Get all customers | Yes |
| GET | `/api/customers/:id` | Get single customer | Yes |
| PUT | `/api/customers/:id` | Update customer | Yes |
| DELETE | `/api/customers/:id` | Delete customer | Yes |

**Customer Request Body:**
```json
{
  "name": "Jane Smith",
  "company": "Tech Corp",
  "email": "jane@techcorp.com",
  "phone": "+1234567890",
  "notes": "Important client"
}
```

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Check API status |

---

## 🔐 Authentication Flow

1. **Registration:**
   - User submits registration form
   - Backend validates input using express-validator
   - Password is hashed using bcryptjs (10 salt rounds)
   - User is saved to MongoDB
   - JWT token is generated and returned

2. **Login:**
   - User submits credentials
   - Backend validates email and password
   - Password is compared with hashed version
   - JWT token is generated (7-day expiry)
   - Token is stored in localStorage

3. **Protected Routes:**
   - Token is sent in Authorization header: `Bearer <token>`
   - Auth middleware verifies token
   - User ID is extracted and attached to request
   - Route handler processes request

---

## 💾 Database Schemas

### User Schema
```javascript
{
  name: String (required),
  email: String (required, unique, lowercase),
  password: String (required, hashed),
  role: String (enum: ['admin', 'user'], default: 'user'),
  timestamps: true
}
```

### Customer Schema
```javascript
{
  name: String (required),
  company: String,
  email: String (required),
  phone: String,
  notes: String,
  owner: ObjectId (ref: 'User'),
  timestamps: true
}
```

---

## ✨ Features

### User Management
- ✅ Secure user registration with password hashing
- ✅ Login with JWT token generation
- ✅ Role-based access (Admin/User)
- ✅ User profile display in dashboard
- ✅ Secure logout

### Customer Management
- ✅ Add new customers with validation
- ✅ View all customers in a table
- ✅ Edit customer details inline
- ✅ Delete customers with confirmation
- ✅ Real-time customer count statistics
- ✅ Owner-based customer filtering (users only see their own customers)

### UI/UX Features
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern gradient backgrounds
- ✅ Form validation with error messages
- ✅ Success/error notifications
- ✅ Loading states on buttons
- ✅ Inline editing in table
- ✅ Confirmation dialogs for destructive actions
- ✅ Clean and intuitive interface

### Security Features
- ✅ Password hashing with bcryptjs
- ✅ JWT token authentication
- ✅ Protected routes
- ✅ Input validation (client & server)
- ✅ Security headers with Helmet
- ✅ CORS configuration
- ✅ Owner-based authorization

---

## 🎨 UI Screenshots Description

### Login Page
- Gradient purple-pink background
- Clean white card with shadow
- Email and password inputs with validation
- Link to signup page
- Error message display

### Signup Page
- Gradient indigo-purple background
- Form fields: name, email, password, role
- Client-side validation
- Link to login page

### Dashboard
- **Sidebar:**
  - User profile (name, email, role badge)
  - Navigation menu
  - Customer statistics
  - Logout button

- **Main Content:**
  - Add Customer Form (with validation)
  - Customer List Table (with edit/delete actions)
  - Inline editing capability

---

## 🧪 Testing the Application

### Manual Testing Steps

1. **Test Registration:**
   - Navigate to signup page
   - Fill in all fields
   - Verify validation messages
   - Submit and check success

2. **Test Login:**
   - Use registered credentials
   - Verify redirect to dashboard
   - Check token in localStorage

3. **Test Add Customer:**
   - Fill customer form
   - Test validation (empty fields, invalid email)
   - Submit and verify customer appears in list

4. **Test Edit Customer:**
   - Click "Edit" button on a customer
   - Modify fields
   - Click "Save" and verify changes

5. **Test Delete Customer:**
   - Click "Delete" button
   - Confirm deletion
   - Verify customer is removed

6. **Test Logout:**
   - Click logout button
   - Verify redirect to login
   - Verify token is removed

---

## 🔧 Configuration

### Backend Configuration

**Environment Variables (.env):**
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT signing
- `PORT` - Server port (default: 5000)
- `CLIENT_URL` - Frontend URL for CORS (default: http://localhost:5173)

**Middleware Stack:**
1. Helmet - Security headers
2. Morgan - Request logging
3. CORS - Cross-origin requests
4. Cookie Parser - Parse cookies
5. Express JSON - Parse JSON bodies
6. Express URL Encoded - Parse URL-encoded bodies

### Frontend Configuration

**Vite Configuration:**
- React plugin enabled
- Development server on port 5173
- Hot Module Replacement (HMR)

**API Configuration:**
- Base URL: `http://localhost:5000/api`
- Automatic token attachment via interceptors
- Centralized error handling

---

## 📝 Code Documentation

### Key Backend Files

**server.js**
- Express app initialization
- Middleware configuration
- Route mounting
- Error handling
- Server startup

**authController.js**
- `register()` - User registration with password hashing
- `login()` - User authentication with JWT generation
- `getCurrentUser()` - Fetch authenticated user details

**customerController.js**
- `createCustomer()` - Create new customer
- `getCustomers()` - Get all customers for logged-in user
- `getCustomerById()` - Get single customer
- `updateCustomer()` - Update customer details
- `deleteCustomer()` - Delete customer

**authMiddleware.js**
- Verifies JWT token from Authorization header or cookies
- Extracts user information
- Attaches user to request object

### Key Frontend Files

**App.jsx**
- React Router configuration
- Route definitions
- Protected route wrapper

**Dashboard.jsx**
- Main application layout
- User info display
- Customer statistics
- Navigation sidebar

**CustomerForm.jsx**
- Add customer form
- Client-side validation
- Success/error notifications
- Form reset on success

**CustomerList.jsx**
- Customer table display
- Inline editing functionality
- Delete with confirmation
- Real-time updates

---

## 🚀 Deployment Considerations

### Backend Deployment (Heroku/Railway/Render)
1. Set environment variables
2. Ensure MongoDB Atlas is accessible
3. Update CORS origin to production URL
4. Use production-ready MongoDB connection
5. Set NODE_ENV to 'production'

### Frontend Deployment (Vercel/Netlify)
1. Build the project: `npm run build`
2. Set VITE_API_URL environment variable
3. Configure redirects for SPA routing
4. Deploy the `dist` folder

---

## 🐛 Known Issues & Solutions

### Issue: CORS Error
**Solution:** Ensure backend CORS is configured with correct frontend URL

### Issue: Token Expired
**Solution:** Login again to get a new token (7-day expiry)

### Issue: MongoDB Connection Failed
**Solution:** Check MongoDB URI and network access in MongoDB Atlas

---

## 📚 Learning Outcomes

This project demonstrates:
- Full-stack application architecture
- RESTful API design principles
- JWT authentication implementation
- React hooks and state management
- Form validation techniques
- Responsive UI design with TailwindCSS
- Error handling best practices
- Security considerations in web applications
- Database modeling with Mongoose
- Modern JavaScript (ES6+) features

---

## 👨‍💻 Author

**Adithya Nanimon**

---

## 📄 License

This project is created for educational purposes as part of Assignment No. 14.

---

## 🙏 Acknowledgments

- MongoDB Atlas for database hosting
- TailwindCSS for styling framework
- React and Vite teams for excellent tools
- Express.js community for middleware packages

---

## 📞 Support

For any queries or issues, please refer to the code comments or contact the author.

---

**Last Updated:** October 5, 2025
