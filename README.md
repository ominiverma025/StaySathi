# StaySathi - Hostel Management System

## Overview

StaySathi is a comprehensive hostel management system designed to streamline hostel operations, room allocations, complaint management, and communication between students, faculty, and wardens.

## Tech Stack

### Backend
- **Java 17**
- **Spring Boot 3.1.5**
- **Spring Data JPA**
- **MySQL 8.0**
- **Maven**

### Frontend
- **HTML5**
- **CSS3**
- **JavaScript (ES6+)**
- **Font Awesome 6.0**

## Project Structure

```
StaySathi/
├── backend/                          # Spring Boot Backend
│   ├── src/main/java/com/staysathi/
│   │   ├── HostelManagementApplication.java
│   │   ├── entity/                   # JPA Entities
│   │   │   ├── Contact.java
│   │   │   ├── Role.java
│   │   │   ├── User.java
│   │   │   ├── StudentDetail.java
│   │   │   ├── Room.java
│   │   │   ├── RoomManage.java
│   │   │   └── UserComplaint.java
│   │   ├── repository/               # JPA Repositories
│   │   ├── service/                  # Business Logic
│   │   ├── controller/               # REST Controllers
│   │   ├── dto/                      # Data Transfer Objects
│   │   └── config/                   # Configuration Classes
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── frontend/                         # Frontend Files
│   ├── pages/                        # HTML Pages
│   │   ├── index.html               # Warden Dashboard
│   │   ├── login.html               # Login/Signup Page
│   │   ├── student-dashboard.html   # Student Dashboard
│   │   ├── faculty-dashboard.html   # Faculty Dashboard
│   │   ├── contact.html             # Contact Page
│   │   ├── about.html               # About Page
│   │   └── team.html                # Team Page
│   ├── styles/
│   │   └── style.css                # Main Stylesheet
│   └── scripts/                      # JavaScript Files
│       ├── script.js                # Common Scripts
│       ├── auth.js                  # Authentication
│       ├── dashboard-api.js         # API Integration
│       ├── contact-form.js          # Contact Form Handler
│       ├── warden-dashboard.js      # Warden Functionality
│       ├── student-dashboard.js     # Student Functionality
│       └── faculty-dashboard.js     # Faculty Functionality
├── common/                           # Common Utilities
│   ├── constants.js                 # Application Constants
│   └── api-config.js                # API Configuration
└── README.md

```

## Database Schema

### Tables

1. **role**
   - `id` (Primary Key)
   - `role_name` (Student, Faculty, Warden)
   - `created_date`

2. **user**
   - `id` (Primary Key)
   - `name`
   - `username` (Unique)
   - `password`
   - `role_id` (Foreign Key)
   - `created_date`

3. **contacts**
   - `id` (Primary Key)
   - `name` (First Name + Last Name)
   - `email`
   - `phone`
   - `subject`
   - `message`
   - `created_date`

4. **student_detail**
   - `id` (Primary Key)
   - `course` (B.COM, B.TECH, BHMS, etc.)
   - `admission_year`
   - `passout_year`
   - `current_year`
   - `room_no`
   - `user_pk` (Foreign Key)
   - `created_date`

5. **room**
   - `id` (Primary Key)
   - `room_name`
   - `disable` (Boolean, default: false)
   - `created_date`

6. **room_manage**
   - `id` (Primary Key)
   - `date_of_join`
   - `date_to_leave`
   - `alloted_fee`
   - `pending_fee`
   - `status` (INITIATED, IN_PROGRESS, RESOLVED)
   - `room_pk` (Foreign Key)
   - `user_pk` (Foreign Key)
   - `created_date`

7. **user_complaint**
   - `id` (Primary Key)
   - `title` (Enum: ELECTRICITY_ISSUE, WIFI_ISSUE, CLEANLINESS_ISSUE, PLUMBING_ISSUE, RAGGING_ISSUE, MESS_ISSUE)
   - `description`
   - `status` (INITIATED, IN_PROGRESS, RESOLVED)
   - `user_pk` (Foreign Key)
   - `created_date`

## Features

### Warden Dashboard
- View total student count
- View available rooms count
- Add new rooms
- Allocate rooms to students
- View and manage complaints
- Complete hostel overview

### Student Dashboard
- View room details
- Check fee status
- Raise complaints
- View complaint history

### Faculty Dashboard
- View room details
- Check fee status
- Raise complaints
- View complaint history

### Authentication
- Login for all users
- Signup with role selection (Student, Faculty, Warden)
- Role-based access control

### Contact Management
- Contact form for queries
- Stores all submissions in database

## Setup Instructions

### Prerequisites

1. **Java Development Kit (JDK) 17 or higher**
   - Download from: https://www.oracle.com/java/technologies/downloads/
   - Verify installation: `java -version`

2. **Maven 3.6 or higher**
   - Download from: https://maven.apache.org/download.cgi
   - Verify installation: `mvn -version`

3. **MySQL 8.0 or higher**
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Verify installation: `mysql --version`

4. **IDE (Optional but recommended)**
   - IntelliJ IDEA / Eclipse / VS Code

### Database Setup

1. **Start MySQL Server**
   ```bash
   # On macOS
   sudo /usr/local/mysql/support-files/mysql.server start
   
   # On Linux
   sudo systemctl start mysql
   
   # On Windows
   # Start MySQL from Services or MySQL Workbench
   ```

2. **Create Database**
   ```bash
   mysql -u root -p
   ```
   
   Then execute:
   ```sql
   CREATE DATABASE hostel_management;
   ```

3. **Update Database Credentials**
   
   Edit `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=your_mysql_password
   ```

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Build the project**
   ```bash
   mvn clean install
   ```

3. **Run the application**
   ```bash
   mvn spring-boot:run
   ```
   
   Alternative: Run from IDE
   - Open `HostelManagementApplication.java`
   - Right-click and select "Run"

4. **Verify Backend is Running**
   - Server should start on: `http://localhost:8080/api`
   - Check console for: "Hostel Management System is running..."

### Frontend Setup

1. **Open HTML Files in Browser**
   
   You can use any of these methods:

   **Method 1: Direct File Opening**
   - Navigate to `frontend/pages/`
   - Double-click `login.html` to open in browser

   **Method 2: Using Live Server (Recommended)**
   - Install VS Code extension: "Live Server"
   - Right-click on `login.html`
   - Select "Open with Live Server"

   **Method 3: Using Python HTTP Server**
   ```bash
   cd frontend/pages
   python3 -m http.server 8000
   ```
   Then open: `http://localhost:8000/login.html`

2. **Access the Application**
   - Login/Signup: `login.html`
   - After login, you'll be redirected based on role:
     - Warden → `index.html`
     - Student → `student-dashboard.html`
     - Faculty → `faculty-dashboard.html`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Users
- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `GET /api/users/stats` - Get user statistics

### Rooms
- `GET /api/rooms` - Get all rooms
- `POST /api/rooms` - Create new room
- `GET /api/rooms/available` - Get available rooms
- `GET /api/rooms/stats` - Get room statistics
- `POST /api/rooms/allocate` - Allocate room to user
- `GET /api/rooms/allocations` - Get all allocations
- `GET /api/rooms/allocations/user/{userId}` - Get user allocations

### Complaints
- `GET /api/complaints` - Get all complaints
- `POST /api/complaints` - Create complaint
- `GET /api/complaints/user/{userId}` - Get user complaints
- `PUT /api/complaints/{id}/status` - Update complaint status

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contacts

## Default Roles

The system initializes with three roles:
1. **Student** - For hostel residents
2. **Faculty** - For teaching staff
3. **Warden** - For hostel administrators

## Testing the Application

### Step 1: Create a Warden Account
1. Open `login.html`
2. Click "Sign Up"
3. Fill in details:
   - Name: Admin User
   - Username: admin
   - Password: admin123
   - Role: Warden
4. Click "Sign Up"

### Step 2: Login as Warden
1. Login with warden credentials
2. You'll be redirected to warden dashboard

### Step 3: Add Rooms
1. Click "Add Room" button
2. Enter room name (e.g., "Room 101")
3. Submit

### Step 4: Create Student Account
1. Logout
2. Sign up as Student
3. Login with student credentials

### Step 5: Allocate Room (as Warden)
1. Login as warden
2. Click "Allocate Room"
3. Select student and room
4. Fill in dates and fee
5. Submit

### Step 6: View Room Details (as Student)
1. Login as student
2. View room details on dashboard

### Step 7: Raise Complaint (as Student)
1. Click "Raise Complaint"
2. Select complaint type
3. Enter description
4. Submit

## Troubleshooting

### Backend Issues

**Issue: Port 8080 already in use**
```properties
# Change port in application.properties
server.port=8081
```

**Issue: Database connection failed**
- Check if MySQL is running
- Verify credentials in `application.properties`
- Ensure database `hostel_management` exists

**Issue: Lombok annotations not working**
- Enable annotation processing in IDE
- Install Lombok plugin

### Frontend Issues

**Issue: API calls failing (CORS error)**
- Ensure backend is running on port 8080
- Check browser console for errors
- Verify API_BASE_URL in `api-config.js`

**Issue: Pages not redirecting after login**
- Check browser console for JavaScript errors
- Verify all script files are loaded correctly

## Security Notes

⚠️ **Important**: This is a development version. For production:

1. **Password Encryption**
   - Implement BCrypt password hashing
   - Add Spring Security

2. **JWT Authentication**
   - Replace session storage with JWT tokens
   - Implement token refresh mechanism

3. **CORS Configuration**
   - Restrict allowed origins
   - Don't use wildcard (*) in production

4. **Input Validation**
   - Add server-side validation
   - Sanitize user inputs

5. **HTTPS**
   - Use HTTPS in production
   - Configure SSL certificates

## Future Enhancements

- Email notifications
- SMS alerts
- Payment gateway integration
- File upload for documents
- Advanced reporting
- Mobile application
- Real-time chat support

## Contributors

- Shivani Agarwal - Project Developer

## License

This project is for educational purposes.

## Support

For issues or questions, please contact through the contact form in the application.

---

**StaySathi** - Where Living Meets Comfort

