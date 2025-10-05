# Testing Guide - CRM Application

## 🧪 Comprehensive Testing Instructions

This guide provides step-by-step instructions for testing all features of the CRM application.

---

## Prerequisites

Before testing, ensure:
- ✅ Backend server is running on `http://localhost:5000`
- ✅ Frontend server is running on `http://localhost:5173`
- ✅ MongoDB connection is active
- ✅ Browser console is open (F12) to monitor errors

---

## Test Case 1: User Registration

### Steps:
1. Open browser and navigate to `http://localhost:5173`
2. You should be redirected to `/login`
3. Click on "Sign Up" link
4. Fill in the registration form:
   - **Name:** Test User
   - **Email:** test@example.com
   - **Password:** test123
   - **Role:** User

### Expected Results:
- ✅ Form validates all fields
- ✅ Shows error if password is less than 6 characters
- ✅ Shows error if email format is invalid
- ✅ On success: Shows alert "Registration successful! Please login."
- ✅ Redirects to login page

### Error Cases to Test:
- Empty name field → "Name is required"
- Invalid email → "Invalid email format"
- Password < 6 chars → "Password must be at least 6 characters"

---

## Test Case 2: User Login

### Steps:
1. On login page, enter credentials:
   - **Email:** test@example.com
   - **Password:** test123
2. Click "Login" button

### Expected Results:
- ✅ Shows "Logging in..." on button while processing
- ✅ On success: Redirects to `/dashboard`
- ✅ Token is stored in localStorage (check DevTools → Application → Local Storage)
- ✅ Dashboard displays user information in sidebar

### Error Cases to Test:
- Wrong email → "Invalid credentials"
- Wrong password → "Invalid credentials"
- Empty fields → Validation errors

---

## Test Case 3: Dashboard Display

### Steps:
1. After successful login, observe the dashboard

### Expected Results:
- ✅ Sidebar shows:
  - User name
  - User email
  - User role badge
  - Customer statistics (Total: 0 initially)
- ✅ Main content shows:
  - "Add New Customer" section
  - "Customer List" section (empty initially)
- ✅ No console errors

---

## Test Case 4: Add Customer (Valid Data)

### Steps:
1. In "Add New Customer" form, fill:
   - **Name:** John Doe
   - **Company:** Tech Corp
   - **Email:** john@techcorp.com
   - **Phone:** +1234567890
   - **Notes:** Important client
2. Click "Add Customer"

### Expected Results:
- ✅ Shows "Saving..." on button
- ✅ Green success message: "✓ Customer added successfully!"
- ✅ Form clears automatically
- ✅ Customer appears in the table below
- ✅ Customer count updates in sidebar
- ✅ Success message disappears after 3 seconds

---

## Test Case 5: Add Customer (Validation)

### Steps:
1. Try to submit form with empty name
2. Try to submit with invalid email format
3. Try to submit with invalid phone number

### Expected Results:
- ✅ Empty name → "Name is required" (red error below field)
- ✅ Invalid email → "Invalid email format"
- ✅ Invalid phone → "Invalid phone number format"
- ✅ Form doesn't submit until all validations pass
- ✅ Error messages clear when user starts typing

---

## Test Case 6: View Customer List

### Steps:
1. Add 3-5 customers with different data
2. Observe the customer list table

### Expected Results:
- ✅ All customers display in table
- ✅ Table shows: Name, Company, Email, Phone, Notes, Actions
- ✅ Each row has "Edit" and "Delete" buttons
- ✅ Data is properly formatted
- ✅ Empty fields show "-"
- ✅ Notes column truncates long text

---

## Test Case 7: Edit Customer (Inline Editing)

### Steps:
1. Click "Edit" button on any customer row
2. Row background changes to light blue
3. All fields become editable input boxes
4. Modify the customer name to "Jane Doe Updated"
5. Modify the company to "New Tech Corp"
6. Click "Save"

### Expected Results:
- ✅ Row enters edit mode with blue background
- ✅ All fields show as input boxes with current values
- ✅ "Edit" and "Delete" buttons change to "Save" and "Cancel"
- ✅ On save: Row returns to normal view
- ✅ Updated data is displayed
- ✅ Changes persist on page refresh

---

## Test Case 8: Cancel Edit

### Steps:
1. Click "Edit" on a customer
2. Change some fields
3. Click "Cancel" button

### Expected Results:
- ✅ Row returns to normal view
- ✅ Changes are discarded
- ✅ Original data is still displayed

---

## Test Case 9: Delete Customer

### Steps:
1. Click "Delete" button on any customer
2. Browser confirmation dialog appears
3. Click "OK" to confirm

### Expected Results:
- ✅ Confirmation dialog: "Delete this customer?"
- ✅ On confirm: Customer is removed from table
- ✅ Customer count decreases in sidebar
- ✅ No console errors

### Cancel Delete:
1. Click "Delete"
2. Click "Cancel" in confirmation dialog
3. Customer remains in table

---

## Test Case 10: Multiple Customers

### Steps:
1. Add 10+ customers
2. Test scrolling in the table
3. Edit different customers
4. Delete some customers

### Expected Results:
- ✅ Table handles multiple rows properly
- ✅ Scrolling works smoothly
- ✅ Each customer can be edited independently
- ✅ Deletions update the list correctly
- ✅ Statistics remain accurate

---

## Test Case 11: Logout

### Steps:
1. Click "Logout" button in sidebar
2. Observe the behavior

### Expected Results:
- ✅ Redirects to `/login` page
- ✅ Token is removed from localStorage
- ✅ Cannot access `/dashboard` without logging in again
- ✅ Attempting to visit `/dashboard` redirects to `/login`

---

## Test Case 12: Protected Routes

### Steps:
1. Logout from the application
2. Manually try to access `http://localhost:5173/dashboard`

### Expected Results:
- ✅ Automatically redirects to `/login`
- ✅ Cannot access dashboard without authentication

---

## Test Case 13: Token Persistence

### Steps:
1. Login to the application
2. Close the browser tab
3. Open a new tab and navigate to `http://localhost:5173`

### Expected Results:
- ✅ User remains logged in
- ✅ Redirects to dashboard automatically
- ✅ User data loads correctly

---

## Test Case 14: API Error Handling

### Steps:
1. Stop the backend server
2. Try to add a customer
3. Try to login

### Expected Results:
- ✅ Shows appropriate error message
- ✅ "Error creating customer" or similar
- ✅ Application doesn't crash
- ✅ User can retry after server is back

---

## Test Case 15: Responsive Design

### Steps:
1. Open browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test different screen sizes:
   - Mobile (375px)
   - Tablet (768px)
   - Desktop (1920px)

### Expected Results:
- ✅ Login/Signup forms are centered and readable
- ✅ Dashboard sidebar adapts to screen size
- ✅ Customer table scrolls horizontally on mobile
- ✅ Forms stack vertically on mobile
- ✅ All buttons are clickable
- ✅ Text is readable at all sizes

---

## Test Case 16: Form Validation Edge Cases

### Test Empty Spaces:
1. Enter only spaces in name field
2. Try to submit

**Expected:** "Name is required"

### Test Email Validation:
- `test` → Invalid
- `test@` → Invalid
- `test@domain` → Invalid
- `test@domain.com` → Valid

### Test Phone Validation:
- `abc123` → Invalid
- `+1-234-567-8900` → Valid
- `(123) 456-7890` → Valid

---

## Test Case 17: Concurrent Editing

### Steps:
1. Open two browser windows side by side
2. Login to both with same credentials
3. Add a customer in window 1
4. Observe window 2

### Expected Results:
- ✅ Window 2 doesn't auto-update (requires manual refresh)
- ✅ Both windows can edit independently
- ✅ Last save wins (expected behavior)

---

## Test Case 18: User Isolation

### Steps:
1. Create two user accounts (User A and User B)
2. Login as User A and add 3 customers
3. Logout and login as User B
4. Add 2 customers

### Expected Results:
- ✅ User A sees only their 3 customers
- ✅ User B sees only their 2 customers
- ✅ Users cannot see each other's customers
- ✅ Each user has independent customer count

---

## Test Case 19: Long Text Handling

### Steps:
1. Add a customer with very long notes (500+ characters)
2. Add a customer with very long company name

### Expected Results:
- ✅ Long notes are truncated in table view
- ✅ Full text is visible in edit mode
- ✅ No layout breaking
- ✅ Text doesn't overflow container

---

## Test Case 20: Special Characters

### Steps:
1. Add customer with special characters:
   - Name: "O'Brien & Sons"
   - Company: "Tech <Corp>"
   - Email: "test+tag@example.com"

### Expected Results:
- ✅ Special characters are saved correctly
- ✅ No XSS vulnerabilities
- ✅ Data displays properly
- ✅ Edit and delete work normally

---

## Performance Testing

### Load Testing:
1. Add 50+ customers
2. Observe table rendering
3. Test edit/delete operations

### Expected Results:
- ✅ Table renders without lag
- ✅ Operations remain responsive
- ✅ No memory leaks (check DevTools → Memory)

---

## Browser Compatibility

Test the application on:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Edge (latest)
- ✅ Safari (if available)

All features should work consistently across browsers.

---

## API Testing with Postman/Thunder Client

### Test Authentication:

**Register:**
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "API Test User",
  "email": "apitest@example.com",
  "password": "test123",
  "role": "user"
}
```

**Login:**
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "apitest@example.com",
  "password": "test123"
}
```

**Get Current User:**
```
GET http://localhost:5000/api/auth/me
Authorization: Bearer <your-token>
```

### Test Customer CRUD:

**Create Customer:**
```
POST http://localhost:5000/api/customers
Authorization: Bearer <your-token>
Content-Type: application/json

{
  "name": "API Customer",
  "company": "Test Corp",
  "email": "api@test.com",
  "phone": "1234567890",
  "notes": "Created via API"
}
```

**Get All Customers:**
```
GET http://localhost:5000/api/customers
Authorization: Bearer <your-token>
```

**Update Customer:**
```
PUT http://localhost:5000/api/customers/<customer-id>
Authorization: Bearer <your-token>
Content-Type: application/json

{
  "name": "Updated Name",
  "company": "Updated Corp"
}
```

**Delete Customer:**
```
DELETE http://localhost:5000/api/customers/<customer-id>
Authorization: Bearer <your-token>
```

---

## Common Issues & Troubleshooting

### Issue: "Network Error"
**Check:**
- Backend server is running
- Correct port (5000)
- No firewall blocking

### Issue: "Token is not valid"
**Solution:**
- Logout and login again
- Check token in localStorage
- Token might be expired (7 days)

### Issue: "Customer not found"
**Check:**
- Customer ID is correct
- Customer belongs to logged-in user
- Customer wasn't deleted

### Issue: Form doesn't submit
**Check:**
- All required fields are filled
- Validation errors are resolved
- Network connection is active

---

## Test Checklist

Use this checklist to ensure all features are tested:

- [ ] User Registration
- [ ] User Login
- [ ] Dashboard Display
- [ ] Add Customer (valid data)
- [ ] Add Customer (validation)
- [ ] View Customer List
- [ ] Edit Customer
- [ ] Cancel Edit
- [ ] Delete Customer
- [ ] Logout
- [ ] Protected Routes
- [ ] Token Persistence
- [ ] Error Handling
- [ ] Responsive Design
- [ ] User Isolation
- [ ] API Endpoints
- [ ] Browser Compatibility

---

## Video Recording Checklist

For the assignment video demonstration, show:

1. ✅ Project structure overview
2. ✅ Backend code walkthrough
3. ✅ Frontend code walkthrough
4. ✅ Start backend server
5. ✅ Start frontend server
6. ✅ User registration
7. ✅ User login
8. ✅ Add multiple customers
9. ✅ Edit a customer
10. ✅ Delete a customer
11. ✅ Logout and login again
12. ✅ Show responsive design
13. ✅ Show validation errors
14. ✅ Show MongoDB data in Atlas

---

**Testing Completed:** ___/___/2025  
**Tested By:** _________________  
**All Tests Passed:** ☐ Yes ☐ No  
**Issues Found:** _________________
