# Attendance Tracker Backend

Spring Boot REST API for Attendance Management System

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+

## Database Setup

1. Install MySQL and start the service
2. Create database (auto-created by application):
```sql
CREATE DATABASE attendance_db;
```

3. Update credentials in `src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=your_password
```

## Running the Application

1. Navigate to backend directory:
```bash
cd backend
```

2. Build the project:
```bash
mvn clean install
```

3. Run the application:
```bash
mvn spring-boot:run
```

The server will start on `http://localhost:8080`

## Default Credentials

- **Admin**: username: `admin`, password: `admin123`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login for all users

### Admin APIs
- `GET /api/admin/teachers` - Get all teachers
- `POST /api/admin/teachers` - Add new teacher
- `GET /api/admin/students` - Get all students
- `POST /api/admin/students` - Add new student
- `GET /api/admin/subjects` - Get all subjects
- `POST /api/admin/subjects` - Add new subject
- `POST /api/admin/assign-teacher-subject` - Assign teacher to subject

### Teacher APIs
- `GET /api/teacher/subjects/{teacherId}` - Get assigned subjects
- `GET /api/teacher/students?subjectId={id}` - Get students for subject
- `POST /api/teacher/attendance/mark` - Mark attendance
- `GET /api/teacher/attendance/subject/{subjectId}` - Get attendance records

### Student APIs
- `GET /api/student/attendance/{studentId}` - Get attendance statistics
- `GET /api/student/attendance/records/{studentId}` - Get attendance records
- `GET /api/student/alerts/{studentId}` - Get low attendance alerts

## Project Structure

```
backend/
├── src/main/java/com/attendance/
│   ├── config/          # Security & JWT configuration
│   ├── controller/      # REST controllers
│   ├── dto/            # Data transfer objects
│   ├── model/          # JPA entities
│   ├── repository/     # Data repositories
│   ├── service/        # Business logic
│   └── AttendanceTrackerApplication.java
└── src/main/resources/
    ├── application.properties
    └── data.sql
```
