# 🧪 HealthLens AI - Testing Guide

## 📋 Manual Testing Checklist

### ✅ Pre-Testing Setup

1. **Verify all services are running:**
   - ✅ Backend: http://localhost:5000
   - ✅ AI Service: http://localhost:5001
   - ✅ Frontend: http://localhost:5173

2. **Check database connection:**
   - MongoDB Atlas connected
   - Demo users seeded

3. **Check browser console:**
   - No errors on page load
   - WebSocket connection established

---

## 🔐 Authentication Testing

### Test 1: User Registration
**Steps:**
1. Navigate to http://localhost:5173/register
2. Fill in registration form:
   - Name: Test User
   - Email: test@test.com
   - Password: test123
   - Confirm Password: test123
   - Role: Patient
3. Click "Create Account"

**Expected Results:**
- ✅ Success toast notification
- ✅ Redirect to patient dashboard
- ✅ User logged in automatically

### Test 2: User Login (Patient)
**Steps:**
1. Navigate to http://localhost:5173/login
2. Enter credentials:
   - Email: patient@healthlens.com
   - Password: patient123
3. Click "Sign In"

**Expected Results:**
- ✅ Success toast notification
- ✅ Redirect to /patient/dashboard
- ✅ User data loaded in navbar

### Test 3: User Login (Doctor)
**Steps:**
1. Navigate to http://localhost:5173/login
2. Enter credentials:
   - Email: doctor@healthlens.com
   - Password: doctor123
3. Click "Sign In"

**Expected Results:**
- ✅ Success toast notification
- ✅ Redirect to /doctor/dashboard
- ✅ Doctor dashboard displayed

### Test 4: Demo Account Login
**Steps:**
1. Navigate to http://localhost:5173/login
2. Click "Patient Demo" button

**Expected Results:**
- ✅ Auto-login as patient
- ✅ Redirect to patient dashboard

### Test 5: Logout
**Steps:**
1. Click user avatar in navbar
2. Click "Logout"

**Expected Results:**
- ✅ Redirect to login page
- ✅ Token removed from localStorage
- ✅ Cannot access protected routes

---

## 🏥 Patient Dashboard Testing

### Test 6: Initial Dashboard Load
**Steps:**
1. Login as patient
2. Observe dashboard

**Expected Results:**
- ✅ Welcome message with user name
- ✅ "Start Monitoring" button visible
- ✅ No vitals displayed initially (if first time)
- ✅ Empty or previous alerts shown

### Test 7: Start Real-Time Monitoring
**Steps:**
1. Click "Start Monitoring" button
2. Wait 5 seconds

**Expected Results:**
- ✅ Button changes to "Stop Monitoring"
- ✅ Green "Live Monitoring Active" banner appears
- ✅ First vital signs appear within 5 seconds
- ✅ Vital cards show values:
   - Heart Rate (bpm)
   - Temperature (°C)
   - Oxygen Level (%)
   - Blood Pressure (mmHg)

### Test 8: Real-Time Data Updates
**Steps:**
1. Keep monitoring active
2. Observe for 30 seconds

**Expected Results:**
- ✅ Vitals update every 5 seconds
- ✅ Chart updates with new data points
- ✅ Statistics update
- ✅ Smooth animations

### Test 9: Anomaly Detection
**Steps:**
1. Keep monitoring active
2. Wait for anomaly (may take 1-2 minutes)

**Expected Results:**
- ✅ Red toast notification appears
- ✅ Alert card appears in alerts section
- ✅ Vital card shows warning/danger status
- ✅ Recommendations displayed
- ✅ Severity badge shown (low/medium/high/critical)

### Test 10: Stop Monitoring
**Steps:**
1. Click "Stop Monitoring" button

**Expected Results:**
- ✅ Button changes to "Start Monitoring"
- ✅ Green banner disappears
- ✅ Data stops updating
- ✅ Last values remain displayed

### Test 11: View Health Statistics
**Steps:**
1. Scroll to "7-Day Statistics" section

**Expected Results:**
- ✅ Average heart rate displayed
- ✅ Average temperature displayed
- ✅ Total readings count shown
- ✅ Anomaly count shown

### Test 12: View Health Trends Chart
**Steps:**
1. Scroll to "Health Trends" section
2. Hover over chart lines

**Expected Results:**
- ✅ Interactive line chart displayed
- ✅ Multiple vital signs plotted
- ✅ Tooltips show on hover
- ✅ Legend shows data series
- ✅ Chart responsive to window size

### Test 13: Alert Management
**Steps:**
1. Find an unread alert
2. Click checkmark icon to mark as read
3. Click X icon to delete

**Expected Results:**
- ✅ Alert marked as read (opacity changes)
- ✅ Unread count decreases
- ✅ Alert deleted from list
- ✅ Success toast notifications

---

## 👨‍⚕️ Doctor Dashboard Testing

### Test 14: Doctor Dashboard Overview
**Steps:**
1. Login as doctor
2. Observe dashboard

**Expected Results:**
- ✅ Statistics cards show:
   - Total Patients
   - Active Alerts
   - Critical Alerts
- ✅ Recent anomalies section (if any)
- ✅ Patient list table

### Test 15: View Patient List
**Steps:**
1. Scroll to "All Patients" section
2. Observe table

**Expected Results:**
- ✅ Patient names displayed
- ✅ Contact information shown
- ✅ Latest vitals displayed
- ✅ Health status badges
- ✅ Alert counts shown
- ✅ "View Details" buttons

### Test 16: View Patient Details
**Steps:**
1. Click "View Details" on any patient
2. Observe patient detail view

**Expected Results:**
- ✅ Patient information displayed
- ✅ Statistics cards shown
- ✅ Recent alerts listed
- ✅ "Back to Overview" button works

### Test 17: Recent Anomalies
**Steps:**
1. If recent anomalies exist, observe section
2. Click "View Details" on anomaly

**Expected Results:**
- ✅ Anomaly details shown
- ✅ Patient name displayed
- ✅ Time since anomaly shown
- ✅ Redirects to patient details

---

## 👤 Profile Testing

### Test 18: View Profile
**Steps:**
1. Click user avatar in navbar
2. Click "Profile"

**Expected Results:**
- ✅ Profile page loads
- ✅ User information displayed
- ✅ Email field disabled (read-only)
- ✅ "Edit Profile" button visible

### Test 19: Edit Profile
**Steps:**
1. Click "Edit Profile"
2. Change name to "Updated Name"
3. Change age to 30
4. Click "Save Changes"

**Expected Results:**
- ✅ Form fields become editable
- ✅ Success toast notification
- ✅ Profile updated in database
- ✅ Navbar shows updated name
- ✅ Form becomes read-only again

### Test 20: Cancel Edit
**Steps:**
1. Click "Edit Profile"
2. Change some fields
3. Click "Cancel"

**Expected Results:**
- ✅ Changes discarded
- ✅ Original values restored
- ✅ Form becomes read-only

---

## 🔌 WebSocket Testing

### Test 21: WebSocket Connection
**Steps:**
1. Login as patient
2. Open browser DevTools → Network → WS
3. Observe WebSocket connection

**Expected Results:**
- ✅ WebSocket connection established
- ✅ Connection status: "connected"
- ✅ No connection errors

### Test 22: Real-Time Data Flow
**Steps:**
1. Start monitoring
2. Observe WebSocket messages in DevTools

**Expected Results:**
- ✅ "start-simulation" event sent
- ✅ "health-data-update" events received every 5s
- ✅ "anomaly-alert" events received when anomalies occur

### Test 23: WebSocket Reconnection
**Steps:**
1. Start monitoring
2. Stop backend server
3. Wait 5 seconds
4. Restart backend server

**Expected Results:**
- ✅ Frontend shows disconnection
- ✅ Automatic reconnection attempt
- ✅ Connection restored
- ✅ Monitoring resumes

---

## 🤖 AI Service Testing

### Test 24: Normal Vitals
**Steps:**
1. Start monitoring
2. Wait for normal readings

**Expected Results:**
- ✅ Vital cards show "Normal" status
- ✅ Green status badges
- ✅ No alerts generated

### Test 25: High Heart Rate Detection
**Steps:**
1. Keep monitoring active
2. Wait for high heart rate (>100 bpm)

**Expected Results:**
- ✅ Heart rate card shows warning/danger
- ✅ Alert created
- ✅ Recommendations include:
   - "Take deep breaths"
   - "Avoid caffeine"
   - "Practice meditation"

### Test 26: Fever Detection
**Steps:**
1. Keep monitoring active
2. Wait for high temperature (>37.2°C)

**Expected Results:**
- ✅ Temperature card shows warning/danger
- ✅ Alert created
- ✅ Recommendations include:
   - "Take fever-reducing medication"
   - "Stay hydrated"
   - "Rest and avoid exertion"

### Test 27: Low Oxygen Detection
**Steps:**
1. Keep monitoring active
2. Wait for low oxygen (<95%)

**Expected Results:**
- ✅ Oxygen card shows warning/danger
- ✅ Alert created
- ✅ Recommendations include:
   - "Sit upright"
   - "Practice deep breathing"
   - "Seek medical attention if below 90%"

### Test 28: High Blood Pressure Detection
**Steps:**
1. Keep monitoring active
2. Wait for high BP (>120/80)

**Expected Results:**
- ✅ BP card shows warning/danger
- ✅ Alert created
- ✅ Recommendations include:
   - "Reduce salt intake"
   - "Exercise regularly"
   - "Manage stress"

---

## 📱 Responsive Design Testing

### Test 29: Mobile View (375px)
**Steps:**
1. Resize browser to 375px width
2. Navigate through all pages

**Expected Results:**
- ✅ Layout adapts to mobile
- ✅ Navigation works
- ✅ Cards stack vertically
- ✅ Charts remain readable
- ✅ Buttons accessible

### Test 30: Tablet View (768px)
**Steps:**
1. Resize browser to 768px width
2. Navigate through all pages

**Expected Results:**
- ✅ Layout adapts to tablet
- ✅ 2-column grid for cards
- ✅ Charts scale properly

### Test 31: Desktop View (1920px)
**Steps:**
1. Resize browser to 1920px width
2. Navigate through all pages

**Expected Results:**
- ✅ Layout uses full width
- ✅ 4-column grid for cards
- ✅ Proper spacing maintained

---

## 🔒 Security Testing

### Test 32: Protected Routes
**Steps:**
1. Logout
2. Try to access /patient/dashboard directly

**Expected Results:**
- ✅ Redirect to /login
- ✅ Cannot access without authentication

### Test 33: Role-Based Access
**Steps:**
1. Login as patient
2. Try to access /doctor/dashboard

**Expected Results:**
- ✅ Redirect to patient dashboard
- ✅ Cannot access doctor routes

### Test 34: Token Expiration
**Steps:**
1. Login
2. Manually delete token from localStorage
3. Try to make API request

**Expected Results:**
- ✅ API returns 401 Unauthorized
- ✅ Redirect to login page

---

## 🐛 Error Handling Testing

### Test 35: Invalid Login
**Steps:**
1. Enter wrong credentials
2. Click "Sign In"

**Expected Results:**
- ✅ Error toast notification
- ✅ "Invalid email or password" message
- ✅ Form remains on login page

### Test 36: Network Error
**Steps:**
1. Stop backend server
2. Try to login

**Expected Results:**
- ✅ Error toast notification
- ✅ Graceful error message
- ✅ No app crash

### Test 37: AI Service Down
**Steps:**
1. Stop AI service
2. Start monitoring

**Expected Results:**
- ✅ Monitoring continues
- ✅ Data saved to database
- ✅ No anomaly detection
- ✅ No app crash
- ✅ Console shows AI service error

---

## 📊 Performance Testing

### Test 38: Page Load Time
**Steps:**
1. Open DevTools → Network
2. Refresh dashboard page
3. Check load time

**Expected Results:**
- ✅ Page loads in <2 seconds
- ✅ No unnecessary requests
- ✅ Assets cached properly

### Test 39: Real-Time Performance
**Steps:**
1. Start monitoring
2. Let run for 5 minutes
3. Check browser performance

**Expected Results:**
- ✅ No memory leaks
- ✅ Smooth animations
- ✅ No lag in updates
- ✅ CPU usage reasonable

### Test 40: Chart Performance
**Steps:**
1. Generate 50+ data points
2. Observe chart rendering

**Expected Results:**
- ✅ Chart renders smoothly
- ✅ No lag on hover
- ✅ Tooltips responsive

---

## ✅ Test Results Summary

### Critical Tests (Must Pass)
- [ ] Test 2: Patient Login
- [ ] Test 3: Doctor Login
- [ ] Test 7: Start Monitoring
- [ ] Test 8: Real-Time Updates
- [ ] Test 9: Anomaly Detection
- [ ] Test 21: WebSocket Connection
- [ ] Test 32: Protected Routes

### Important Tests (Should Pass)
- [ ] Test 1: Registration
- [ ] Test 12: Chart Display
- [ ] Test 15: Patient List
- [ ] Test 19: Profile Edit
- [ ] Test 29-31: Responsive Design

### Nice to Have (Optional)
- [ ] Test 23: Reconnection
- [ ] Test 38-40: Performance

---

## 🚀 Quick Test Script

Run this quick test to verify basic functionality:

```bash
# 1. Check all services
curl http://localhost:5000/api/health
curl http://localhost:5001/api/health

# 2. Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"patient@healthlens.com","password":"patient123"}'

# 3. Open frontend
start http://localhost:5173
```

---

## 📝 Bug Reporting Template

If you find a bug, report it with:

```
**Bug Title**: [Short description]

**Steps to Reproduce**:
1. 
2. 
3. 

**Expected Result**:
[What should happen]

**Actual Result**:
[What actually happened]

**Environment**:
- Browser: [Chrome/Firefox/Safari]
- OS: [Windows/Mac/Linux]
- Node Version: [x.x.x]
- Python Version: [x.x.x]

**Screenshots**:
[If applicable]

**Console Errors**:
[Any error messages]
```

---

## ✅ Testing Completion

After completing all tests, you should have verified:
- ✅ Authentication system
- ✅ Real-time monitoring
- ✅ AI anomaly detection
- ✅ WebSocket communication
- ✅ Data visualization
- ✅ Role-based access
- ✅ Responsive design
- ✅ Error handling
- ✅ Performance

**Status**: Ready for production! 🚀

---

**Happy Testing! 🧪**
