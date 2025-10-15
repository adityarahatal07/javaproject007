# Attendance Tracker Web Application

A complete full-stack web application for managing student attendance in the Information Technology (IT) branch based on Mumbai University curriculum.

## 🎯 Features

### Admin Features
- ✅ Create and manage teacher accounts with auto-generated credentials
- ✅ Create and manage student accounts (with year and semester assignment)
- ✅ Update/Edit teacher and student information
- ✅ Delete teachers, students, and subjects with cascade handling
- ✅ Assign teachers to specific subjects (one teacher per subject)
- ✅ Unassign subjects from teachers
- ✅ Add custom subjects to any semester
- ✅ Search and filter teachers, students, and subjects
- ✅ Filter students by semester
- ✅ View analytics dashboard with attendance statistics
- ✅ View all attendance records in tabular format
- ✅ Input validation (no whitespace-only entries)
- ✅ Auto-generate username and password (username = password)

### Teacher Features
- ✅ View assigned subjects only
- ✅ Mark attendance for students (Present/Absent)
- ✅ Select date for attendance marking
- ✅ Attendance persistence - once submitted, becomes read-only
- ✅ View students enrolled in their subjects
- ✅ Real-time attendance summary (Present/Absent/Total counts)
- ✅ Attendance percentage calculation
- ✅ Download attendance report as text file
- ✅ Date-based attendance viewing
- ✅ Visual indicators for submitted attendance

### Student Features
- ✅ View attendance statistics for all enrolled subjects
- ✅ See attendance percentage per subject
- ✅ View overall attendance percentage
- ✅ Get alerts when attendance falls below 75%
- ✅ Visual progress bars for each subject
- ✅ Color-coded attendance indicators (green/red)
- ✅ Animated dashboard with GSAP scroll effects
- ✅ Responsive design for mobile devices

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - HTTP client

### Backend
- **Java 17** - Programming language
- **Spring Boot 3.1.5** - Framework
- **Spring Security** - Authentication
- **JWT** - Token-based auth
- **Spring Data JPA** - ORM
- **MySQL** - Database
- **Maven** - Build tool

## 📋 Prerequisites

- Java 17 or higher
- Maven 3.6+
- Node.js 16+
- MySQL 8.0+

## 🚀 Quick Start

### 1. Database Setup

Start MySQL and create database:
```sql
CREATE DATABASE attendance_db;
```

Update database credentials in `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=your_password
```

### 2. Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend will run on `http://localhost:8080`

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:3000`

## 🔐 Default Credentials

**Admin Login:**
- Username: `admin`
- Password: `admin123`

Teacher and student credentials are auto-generated when admin creates accounts.


## 📁 Project Structure

```
attendance-tracker/
├── backend/
│   ├── src/main/java/com/attendance/
│   │   ├── config/          # Security & JWT config
│   │   ├── controller/      # REST controllers
│   │   ├── dto/            # Data transfer objects
│   │   ├── model/          # JPA entities
│   │   ├── repository/     # Data repositories
│   │   ├── service/        # Business logic
│   │   └── AttendanceTrackerApplication.java
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── data.sql
│   ├── pom.xml
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── api/            # API integration
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── README.md
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - Login for all users

### Admin APIs
- `GET /api/admin/teachers` - Get all teachers
- `POST /api/admin/teachers` - Add new teacher
- `PUT /api/admin/teachers/{id}` - Update teacher
- `DELETE /api/admin/teachers/{id}` - Delete teacher
- `GET /api/admin/students` - Get all students
- `POST /api/admin/students` - Add new student
- `PUT /api/admin/students/{id}` - Update student
- `DELETE /api/admin/students/{id}` - Delete student
- `GET /api/admin/subjects` - Get all subjects
- `POST /api/admin/subjects` - Add new subject
- `DELETE /api/admin/subjects/{id}` - Delete subject
- `POST /api/admin/assign-teacher-subject` - Assign teacher to subject
- `DELETE /api/admin/unassign-teacher-subject` - Unassign teacher from subject
- `GET /api/admin/attendance` - Get all attendance records

### Teacher APIs
- `GET /api/teacher/subjects/{teacherId}` - Get assigned subjects
- `GET /api/teacher/students?subjectId={id}` - Get students for subject
- `POST /api/teacher/attendance/mark` - Mark attendance
- `GET /api/teacher/attendance/subject/{subjectId}` - Get attendance records

### Student APIs
- `GET /api/student/attendance/{studentId}` - Get attendance statistics
- `GET /api/student/attendance/records/{studentId}` - Get attendance records
- `GET /api/student/alerts/{studentId}` - Get low attendance alerts

## 🗄️ Database Schema

### Tables
- **admin** - Admin user accounts
- **teacher** - Teacher accounts
- **student** - Student accounts with year and semester
- **subject** - Subjects for all 8 semesters
- **teacher_subject** - Many-to-many mapping
- **attendance** - Attendance records

## 🎨 UI Features

- 🎨 Professional navy blue and golden yellow color theme
- 🎨 Clean, modern dashboard design with card layouts
- 🎨 Responsive layout (mobile-friendly)
- 🎨 Color-coded attendance indicators (green for present, red for absent)
- 🎨 Progress bars for visual feedback
- 🎨 Alert notifications for low attendance (<75%)
- 🎨 Role-based navigation with logout functionality
- 🎨 Grid background pattern with radial gradient
- 🎨 Show/hide password toggle with eye icons (Lucide React)
- 🎨 GSAP scroll animations on student dashboard
- 🎨 Animated list components with fade-in effects
- 🎨 Click spark effect on page interactions
- 🎨 Smooth transitions and hover effects
- 🎨 Search bars with real-time filtering
- 🎨 Inline editing for teacher and student records
- 🎨 Confirmation dialogs for delete operations
- 🎨 Read-only mode for submitted attendance

## 🔒 Security

- 🔐 JWT-based authentication with token storage
- 🔐 Role-based access control (Admin, Teacher, Student)
- 🔐 Password encryption using BCrypt
- 🔐 Protected routes with authentication checks
- 🔐 CORS configuration for frontend-backend communication
- 🔐 Input validation and sanitization (trim whitespace)
- 🔐 Unique constraints on usernames and roll numbers
- 🔐 Cascade delete handling for data integrity
- 🔐 One teacher per subject validation

## 📝 Usage Flow

1. **Admin** logs in with default credentials (admin/admin123)
2. **Admin** creates teacher accounts (username and password auto-generated and displayed)
3. **Admin** creates student accounts with roll number, year, and semester
4. **Admin** assigns teachers to subjects (one teacher per subject enforced)
5. **Admin** can edit/delete teachers, students, and subjects
6. **Admin** views analytics dashboard with attendance statistics
7. **Teacher** logs in with provided credentials
8. **Teacher** selects a subject and date to mark attendance
9. **Teacher** marks students as Present/Absent and submits
10. **Teacher** can view previously submitted attendance (read-only)
11. **Teacher** downloads attendance reports
12. **Student** logs in with provided credentials
13. **Student** views attendance for all enrolled subjects
14. **Student** sees alerts if attendance falls below 75%
15. **Student** monitors overall attendance percentage

## 🤝 Contributing

This is a complete project template. Feel free to customize and extend based on your requirements.

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Generated as a complete full-stack attendance management system for IT branch.
"# javaproject007" 
"# javaproject007" 
"# javaproject007" 
