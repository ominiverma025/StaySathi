# StaySathi - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Database Setup (2 minutes)

```bash
# Start MySQL
mysql -u root -p

# Run the schema
mysql -u root -p < database-schema.sql

# Or manually:
# CREATE DATABASE hostel_management;
```

### Step 2: Configure Backend (1 minute)

Edit `backend/src/main/resources/application.properties`:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### Step 3: Start Backend (1 minute)

```bash
cd backend
mvn spring-boot:run
```

Wait for: `Hostel Management System is running on http://localhost:8080/api`

### Step 4: Open Frontend (1 minute)

**Option A - Direct:**
```bash
# Open in browser
open frontend/pages/login.html
```

**Option B - Live Server (Recommended):**
```bash
cd frontend/pages
python3 -m http.server 8000
# Then open: http://localhost:8000/login.html
```

---

## 🎯 Quick Test Flow

### 1️⃣ Create Warden Account
- Click "Sign Up" on login page
- Name: `Admin User`
- Username: `admin`
- Password: `admin123`
- Role: `Warden`
- Click "Sign Up"

### 2️⃣ Login as Warden
- Username: `admin`
- Password: `admin123`
- You'll see the warden dashboard

### 3️⃣ Add Rooms
- Click "Add Room"
- Enter: `Room 101`, `Room 102`, etc.
- Room count updates automatically

### 4️⃣ Create Student Account
- Logout
- Sign up as Student
- Name: `John Doe`
- Username: `john`
- Password: `john123`
- Role: `Student`

### 5️⃣ Allocate Room (as Warden)
- Login as warden again
- Click "Allocate Room"
- Select student: John Doe
- Select room: Room 101
- Join date: Today
- Fee: 15000
- Submit

### 6️⃣ View Room (as Student)
- Login as `john`
- See room details on dashboard
- View fee status

### 7️⃣ Raise Complaint (as Student)
- Click "Raise Complaint"
- Type: WiFi Issue
- Description: "Internet not working"
- Submit

---

## 📋 Default Credentials

After running `database-schema.sql`:

**Warden:**
- Username: `admin`
- Password: `admin123`

---

## 🔧 Common Issues & Fixes

### Backend won't start?
```bash
# Check if port 8080 is free
lsof -i :8080

# Or change port in application.properties
server.port=8081
```

### Database connection failed?
```bash
# Check MySQL is running
sudo systemctl status mysql  # Linux
brew services list | grep mysql  # macOS

# Verify database exists
mysql -u root -p -e "SHOW DATABASES;"
```

### API calls failing?
- Check backend is running: http://localhost:8080/api
- Check browser console for errors
- Verify CORS settings in backend

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `README.md` | Complete documentation |
| `PROJECT_SUMMARY.md` | Project overview |
| `database-schema.sql` | Database setup |
| `QUICK_START.md` | This guide |
| `backend/pom.xml` | Maven dependencies |
| `backend/src/main/resources/application.properties` | Backend config |
| `frontend/pages/login.html` | Entry point |
| `common/api-config.js` | API endpoints |

---

## 🎨 Pages Overview

| Page | URL | Access |
|------|-----|--------|
| Login/Signup | `login.html` | Public |
| Warden Dashboard | `index.html` | Warden only |
| Student Dashboard | `student-dashboard.html` | Student only |
| Faculty Dashboard | `faculty-dashboard.html` | Faculty only |
| Contact | `contact.html` | Public |
| About | `about.html` | Public |
| Team | `team.html` | Public |

---

## 🛠️ Tech Stack

- **Backend**: Java 17, Spring Boot 3.1.5, MySQL 8.0
- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Build**: Maven
- **API**: RESTful

---

## 📞 Need Help?

1. Check `README.md` for detailed setup
2. Check `PROJECT_SUMMARY.md` for feature list
3. Use contact form in the application
4. Check browser console for JavaScript errors
5. Check backend logs for server errors

---

## ✅ Checklist

Before reporting issues, verify:

- [ ] MySQL is running
- [ ] Database `hostel_management` exists
- [ ] Backend is running (check port 8080)
- [ ] Credentials are correct in `application.properties`
- [ ] Browser console shows no errors
- [ ] You're accessing correct URLs

---

**StaySathi** - Your hostel management made simple! 🏠

