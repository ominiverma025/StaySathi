# 🚀 Complete Installation Guide - StaySathi

## Prerequisites Installation (macOS)

This guide will help you install everything from scratch and run the project.

---

## Step 1: Install Java JDK 17 (15 minutes)

### Option A: Using Homebrew (Recommended)

1. **Install Homebrew** (if not already installed):
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

2. **Install Java 17**:
   ```bash
   brew install openjdk@17
   ```

3. **Set Java Path**:
   ```bash
   echo 'export PATH="/opt/homebrew/opt/openjdk@17/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

4. **Verify Installation**:
   ```bash
   java -version
   ```
   
   You should see something like:
   ```
   openjdk version "17.0.x" 2023-xx-xx
   ```

### Option B: Manual Installation

1. **Download Java 17**:
   - Visit: https://www.oracle.com/java/technologies/downloads/#java17
   - Download macOS installer (`.dmg` file)
   - Double-click and follow installation wizard

2. **Verify Installation**:
   ```bash
   java -version
   ```

---

## Step 2: Install Maven (5 minutes)

### Using Homebrew (Recommended)

```bash
brew install maven
```

### Verify Installation

```bash
mvn -version
```

You should see:
```
Apache Maven 3.x.x
```

---

## Step 3: Install MySQL 8.0 (20 minutes)

### Option A: Using Homebrew (Recommended)

1. **Install MySQL**:
   ```bash
   brew install mysql
   ```

2. **Start MySQL Service**:
   ```bash
   brew services start mysql
   ```

3. **Secure MySQL Installation**:
   ```bash
   mysql_secure_installation
   ```
   
   Follow the prompts:
   - Set root password: `root` (or any password you prefer)
   - Remove anonymous users: `Y`
   - Disallow root login remotely: `Y`
   - Remove test database: `Y`
   - Reload privilege tables: `Y`

4. **Test MySQL Connection**:
   ```bash
   mysql -u root -p
   ```
   Enter your password when prompted.

### Option B: Using MySQL DMG Installer

1. **Download MySQL**:
   - Visit: https://dev.mysql.com/downloads/mysql/
   - Select macOS
   - Download DMG Archive
   - Install by double-clicking

2. **Start MySQL**:
   - Go to System Preferences → MySQL
   - Click "Start MySQL Server"

3. **Add MySQL to PATH**:
   ```bash
   echo 'export PATH="/usr/local/mysql/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

4. **Set Root Password**:
   ```bash
   mysql -u root
   ```
   Then in MySQL:
   ```sql
   ALTER USER 'root'@'localhost' IDENTIFIED BY 'root';
   FLUSH PRIVILEGES;
   EXIT;
   ```

---

## Step 4: Verify All Installations

Run these commands to verify everything is installed:

```bash
# Check Java
java -version

# Check Maven
mvn -version

# Check MySQL
mysql --version

# Test MySQL connection
mysql -u root -p
```

If all commands work without errors, you're ready to proceed!

---

## Step 5: Setup Database (5 minutes)

### Method 1: Using Command Line

```bash
# Navigate to project directory
cd "/Users/shivaniagarwal/Documents/Project Management/StaySathi"

# Login to MySQL
mysql -u root -p

# Enter your password, then run:
source database-schema.sql

# Or you can run it directly:
mysql -u root -p < database-schema.sql
```

### Method 2: Step by Step

```bash
# Login to MySQL
mysql -u root -p
```

Then execute these commands:

```sql
-- Create database
CREATE DATABASE hostel_management;

-- Use the database
USE hostel_management;

-- Exit MySQL
EXIT;
```

Now import the schema:
```bash
mysql -u root -p hostel_management < database-schema.sql
```

### Verify Database Setup

```bash
mysql -u root -p
```

```sql
USE hostel_management;
SHOW TABLES;
SELECT * FROM role;
EXIT;
```

You should see 7 tables and 3 roles (Student, Faculty, Warden).

---

## Step 6: Configure Backend (2 minutes)

1. **Open application.properties**:
   ```bash
   nano backend/src/main/resources/application.properties
   ```
   
   Or use any text editor:
   ```bash
   open -a TextEdit backend/src/main/resources/application.properties
   ```

2. **Update MySQL credentials**:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   ```
   
   Replace `YOUR_MYSQL_PASSWORD` with the password you set during MySQL installation.

3. **Save the file** (Ctrl+O, Enter, Ctrl+X if using nano)

---

## Step 7: Run the Backend (5 minutes)

### First Time Setup

```bash
# Navigate to backend directory
cd "/Users/shivaniagarwal/Documents/Project Management/StaySathi/backend"

# Clean and install dependencies (first time only)
mvn clean install

# This will download all dependencies (may take 3-5 minutes first time)
```

### Start the Server

```bash
# Make sure you're in the backend directory
mvn spring-boot:run
```

**Wait for this message:**
```
Hostel Management System is running on http://localhost:8080/api
```

**Don't close this terminal!** Keep it running.

### If Port 8080 is Already in Use

If you see an error like "Port 8080 already in use":

1. Find what's using port 8080:
   ```bash
   lsof -i :8080
   ```

2. Kill that process:
   ```bash
   kill -9 <PID>
   ```

3. Or change the port in `application.properties`:
   ```properties
   server.port=8081
   ```
   Then update API_BASE_URL in `common/api-config.js` to use port 8081.

---

## Step 8: Run the Frontend (2 minutes)

### Method 1: Using Python HTTP Server (Recommended)

Open a **NEW terminal** (keep backend running in the first one):

```bash
# Navigate to frontend pages
cd "/Users/shivaniagarwal/Documents/Project Management/StaySathi/frontend/pages"

# Start HTTP server on port 3000
python3 -m http.server 3000
```

**Open in browser:**
```
http://localhost:3000/login.html
```

### Method 2: Using VS Code Live Server

1. Install VS Code extension: "Live Server" by Ritwick Dey
2. Open project in VS Code
3. Right-click on `frontend/pages/login.html`
4. Select "Open with Live Server"

### Method 3: Direct File Opening (May have CORS issues)

```bash
# Open directly in browser
open frontend/pages/login.html
```

⚠️ **Note:** If you use this method and API calls fail, use Method 1 or 2 instead.

---

## Step 9: Test the Application (10 minutes)

### 9.1 Create Warden Account

1. **Open** `http://localhost:3000/login.html` in browser
2. **Click** "Sign Up" link
3. **Fill in the form**:
   - Name: `Admin User`
   - Username: `admin`
   - Password: `admin123`
   - Confirm Password: `admin123`
   - Role: `Warden`
4. **Click** "Sign Up"
5. You should see "Account created successfully!"

### 9.2 Login as Warden

1. **Login with**:
   - Username: `admin`
   - Password: `admin123`
2. You'll be redirected to the **Warden Dashboard**
3. You should see:
   - Total Students: 0
   - Available Rooms: 10 (from sample data)

### 9.3 Add a New Room

1. **Click** "Add Room" button
2. **Enter** room name: `Room 301`
3. **Click** "Add Room"
4. Room count should update to 11

### 9.4 Create Student Account

1. **Logout** (click Logout in menu)
2. **Sign Up** with:
   - Name: `John Doe`
   - Username: `john`
   - Password: `john123`
   - Confirm Password: `john123`
   - Role: `Student`
3. **Login** with john's credentials
4. You'll be redirected to **Student Dashboard**
5. You should see "No room allocated yet"

### 9.5 Allocate Room to Student

1. **Logout** and login as **admin** (warden)
2. **Click** "Allocate Room" button
3. **Fill in the form**:
   - Select Student: `John Doe (john)`
   - Select Room: `Room 101`
   - Date of Join: Today's date
   - Allotted Fee: `15000`
4. **Click** "Allocate Room"
5. You should see "Room allocated successfully!"
6. Available rooms should decrease to 10

### 9.6 View Room as Student

1. **Logout** and login as **john**
2. You should now see:
   - Room: Room 101
   - Allotted Fee: ₹15000
   - Pending Fee: ₹15000
   - Payment Status: INITIATED

### 9.7 Raise a Complaint

1. Still logged in as **john**
2. **Click** "Raise Complaint"
3. **Select** Complaint Type: `WiFi Issue`
4. **Enter** Description: `Internet connection is very slow`
5. **Click** "Submit Complaint"
6. Complaint should appear in "My Complaints" section

### 9.8 Test Contact Form

1. **Logout** (or open in new tab)
2. **Navigate to** Contact page
3. **Fill in** the contact form
4. **Click** "Send Message"
5. You should see success message

---

## Troubleshooting

### Problem: "Command not found: java"

**Solution:**
```bash
# Check if Java is installed
which java

# If not found, install Java (see Step 1)
brew install openjdk@17

# Add to PATH
echo 'export PATH="/opt/homebrew/opt/openjdk@17/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

### Problem: "Command not found: mvn"

**Solution:**
```bash
brew install maven
```

### Problem: "Command not found: mysql"

**Solution:**
```bash
# Install MySQL
brew install mysql

# Start MySQL service
brew services start mysql
```

### Problem: "Access denied for user 'root'@'localhost'"

**Solution:**
```bash
# Reset MySQL root password
mysql -u root

# Then in MySQL:
ALTER USER 'root'@'localhost' IDENTIFIED BY 'root';
FLUSH PRIVILEGES;
EXIT;

# Update application.properties with the new password
```

### Problem: Backend fails to start

**Check:**
1. MySQL is running: `brew services list | grep mysql`
2. Database exists: `mysql -u root -p -e "SHOW DATABASES;"`
3. Credentials are correct in `application.properties`
4. Port 8080 is free: `lsof -i :8080`

**View logs:**
```bash
# Backend logs will show in the terminal where you ran mvn spring-boot:run
# Look for error messages in RED
```

### Problem: Frontend can't connect to backend

**Check:**
1. Backend is running (check terminal)
2. Backend URL is correct in `common/api-config.js`:
   ```javascript
   const API_BASE_URL = 'http://localhost:8080/api';
   ```
3. Using HTTP server (not file://)
4. Check browser console (F12) for errors

### Problem: "CORS error" in browser console

**Solution:** Make sure you're running frontend through a web server (Python HTTP server or Live Server), not opening the HTML file directly.

---

## Starting Fresh (Clean Restart)

If something goes wrong and you want to start over:

### 1. Stop Everything

```bash
# Stop backend (Ctrl+C in backend terminal)
# Stop frontend (Ctrl+C in frontend terminal)
```

### 2. Clean Backend

```bash
cd backend
mvn clean
```

### 3. Reset Database

```bash
mysql -u root -p -e "DROP DATABASE IF EXISTS hostel_management;"
mysql -u root -p < database-schema.sql
```

### 4. Start Again

Follow Steps 7-9 again.

---

## Quick Reference

### Start Backend
```bash
cd "/Users/shivaniagarwal/Documents/Project Management/StaySathi/backend"
mvn spring-boot:run
```

### Start Frontend
```bash
cd "/Users/shivaniagarwal/Documents/Project Management/StaySathi/frontend/pages"
python3 -m http.server 3000
```

### Access Application
```
http://localhost:3000/login.html
```

### Default Credentials
- **Warden**: admin / admin123 (create during signup)
- **Student**: john / john123 (create during signup)

---

## System Requirements

- **OS**: macOS 10.15 or later
- **RAM**: 4GB minimum (8GB recommended)
- **Disk Space**: 2GB free space
- **Browser**: Chrome, Firefox, Safari, or Edge (latest version)

---

## Estimated Time

| Task | Time |
|------|------|
| Install Java | 10-15 min |
| Install Maven | 5 min |
| Install MySQL | 15-20 min |
| Setup Database | 5 min |
| Configure Backend | 2 min |
| First Backend Build | 5-10 min |
| Run Application | 2 min |
| Testing | 10 min |
| **Total** | **50-70 minutes** |

---

## Next Steps

Once everything is running:

1. ✅ Read `README.md` for detailed features
2. ✅ Check `PROJECT_SUMMARY.md` for architecture overview
3. ✅ Explore all dashboards (Warden, Student, Faculty)
4. ✅ Test all features
5. ✅ Customize as needed

---

## Need Help?

If you encounter any issues:

1. **Check the error message** carefully
2. **Look in Troubleshooting section** above
3. **Check browser console** (F12 → Console tab)
4. **Check backend terminal** for Java errors
5. **Verify MySQL is running**: `brew services list`

---

## Success Checklist

Before considering installation complete, verify:

- [ ] Java version shows 17.x
- [ ] Maven version shows 3.x
- [ ] MySQL can be accessed with root password
- [ ] Database `hostel_management` exists with 7 tables
- [ ] Backend starts without errors on port 8080
- [ ] Frontend opens in browser
- [ ] Can create and login with warden account
- [ ] Can see dashboard statistics
- [ ] Can add rooms and allocate to students
- [ ] Can login as student and see room details
- [ ] Can raise complaints
- [ ] Contact form works

---

**Congratulations! Your StaySathi Hostel Management System is now running!** 🎉

For daily use, you only need to:
1. Start MySQL (usually auto-starts)
2. Run backend: `mvn spring-boot:run`
3. Run frontend: `python3 -m http.server 3000`
4. Open browser: `http://localhost:3000/login.html`

