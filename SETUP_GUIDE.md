# 📘 Attendance Tracker - Complete Setup Guide for Windows 11

This guide will help you set up and run the Attendance Tracker application on your Windows 11 computer from scratch.

---

## 📋 Table of Contents
1. [Prerequisites Installation](#prerequisites-installation)
2. [Database Setup](#database-setup)
3. [Backend Setup](#backend-setup)
4. [Frontend Setup](#frontend-setup)
5. [Running the Application](#running-the-application)
6. [Troubleshooting](#troubleshooting)

---

## 1. Prerequisites Installation

### Step 1.1: Install Java Development Kit (JDK 17)

**Why?** The backend application is built with Java and requires JDK 17 to run.

1. **Download JDK 17:**
   - Visit: https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html
   - OR use OpenJDK: https://adoptium.net/temurin/releases/?version=17
   - Download **Windows x64 Installer** (`.msi` file)

2. **Install JDK:**
   - Double-click the downloaded `.msi` file
   - Click "Next" through the installation wizard
   - **Important:** Note down the installation path (usually `C:\Program Files\Java\jdk-17`)
   - Click "Finish"

3. **Set Environment Variables:**
   - Press `Windows + X` and select "System"
   - Click "Advanced system settings" on the right
   - Click "Environment Variables" button
   - Under "System variables", click "New"
   - Variable name: `JAVA_HOME`
   - Variable value: `C:\Program Files\Java\jdk-17` (your JDK installation path)
   - Click "OK"
   - Find "Path" in System variables, select it, click "Edit"
   - Click "New" and add: `%JAVA_HOME%\bin`
   - Click "OK" on all windows

4. **Verify Installation:**
   - Open Command Prompt (Press `Windows + R`, type `cmd`, press Enter)
   - Type: `java -version`
   - You should see Java version 17.x.x

---

### Step 1.2: Install Apache Maven

**Why?** Maven is used to build and manage the backend Java project.

1. **Download Maven:**
   - Visit: https://maven.apache.org/download.cgi
   - Download **Binary zip archive** (e.g., `apache-maven-3.9.6-bin.zip`)

2. **Extract Maven:**
   - Extract the zip file to `C:\Program Files\Apache\maven`
   - Final path should be: `C:\Program Files\Apache\maven\apache-maven-3.9.6`

3. **Set Environment Variables:**
   - Press `Windows + X` and select "System"
   - Click "Advanced system settings"
   - Click "Environment Variables"
   - Under "System variables", click "New"
   - Variable name: `MAVEN_HOME`
   - Variable value: `C:\Program Files\Apache\maven\apache-maven-3.9.6`
   - Click "OK"
   - Find "Path" in System variables, select it, click "Edit"
   - Click "New" and add: `%MAVEN_HOME%\bin`
   - Click "OK" on all windows

4. **Verify Installation:**
   - **Close and reopen** Command Prompt
   - Type: `mvn -version`
   - You should see Maven version and Java version

---

### Step 1.3: Install Node.js

**Why?** The frontend application is built with React and requires Node.js.

1. **Download Node.js:**
   - Visit: https://nodejs.org/
   - Download **LTS version** (e.g., 20.x.x) - Windows Installer (`.msi`)

2. **Install Node.js:**
   - Double-click the downloaded `.msi` file
   - Click "Next" through the installation wizard
   - **Check the box** "Automatically install necessary tools"
   - Click "Finish"

3. **Verify Installation:**
   - Open Command Prompt
   - Type: `node -v` (should show v20.x.x)
   - Type: `npm -v` (should show version number)

---

### Step 1.4: Install MySQL Database

**Why?** The application stores all data in MySQL database.

1. **Download MySQL:**
   - Visit: https://dev.mysql.com/downloads/installer/
   - Download **MySQL Installer for Windows** (larger file, includes MySQL Server)

2. **Install MySQL:**
   - Run the installer
   - Choose "Developer Default" setup type
   - Click "Next" and "Execute" to install all components
   - **Configuration:**
     - Type and Networking: Keep defaults (Port 3306)
     - Authentication Method: Use Strong Password Encryption
     - **Set Root Password:** Choose a strong password (e.g., `root123`) - **REMEMBER THIS!**
     - Windows Service: Keep defaults
     - Click "Execute" to apply configuration
   - Click "Finish"

3. **Verify Installation:**
   - Open Command Prompt
   - Type: `mysql --version`
   - You should see MySQL version

---

### Step 1.5: Install Visual Studio Code (Optional but Recommended)

**Why?** VS Code is a great code editor for viewing and editing the project.

1. **Download VS Code:**
   - Visit: https://code.visualstudio.com/
   - Download Windows installer

2. **Install VS Code:**
   - Run the installer
   - Check "Add to PATH" during installation
   - Install recommended extensions when prompted

3. **Install Useful Extensions:**
   - Open VS Code
   - Press `Ctrl + Shift + X` to open Extensions
   - Search and install:
     - "Extension Pack for Java" by Microsoft
     - "Spring Boot Extension Pack" by VMware
     - "ES7+ React/Redux/React-Native snippets"

---

## 2. Database Setup

### Step 2.1: Create Database

1. **Open MySQL Command Line Client:**
   - Press `Windows` key, search for "MySQL 8.0 Command Line Client"
   - Click to open
   - Enter your root password (the one you set during installation)

2. **Create Database:**
   ```sql
   CREATE DATABASE attendance_db;
   ```
   - Press Enter
   - You should see "Query OK"

3. **Verify Database:**
   ```sql
   SHOW DATABASES;
   ```
   - You should see `attendance_db` in the list

4. **Exit MySQL:**
   ```sql
   exit;
   ```

---

## 3. Backend Setup

### Step 3.1: Extract Project Files

1. **Extract the ZIP file** you received to a location like:
   - `C:\Users\YourName\Documents\AttendanceTracker`

2. **Navigate to the project:**
   - Open File Explorer
   - Go to the extracted folder

---

### Step 3.2: Configure Database Connection

1. **Open the backend configuration file:**
   - Navigate to: `backend\src\main\resources\application.properties`
   - Right-click and open with Notepad or VS Code

2. **Update database credentials:**
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/attendance_db
   spring.datasource.username=root
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   ```
   - Replace `YOUR_MYSQL_PASSWORD` with your MySQL root password
   - Save the file (`Ctrl + S`)

---

### Step 3.3: Build Backend

1. **Open Command Prompt:**
   - Press `Windows + R`
   - Type `cmd` and press Enter

2. **Navigate to backend folder:**
   ```cmd
   cd C:\Users\YourName\Documents\AttendanceTracker\backend
   ```
   - Replace the path with your actual project location

3. **Build the project:**
   ```cmd
   mvn clean install
   ```
   - This will download dependencies and build the project
   - **Wait 2-5 minutes** for the first build
   - You should see "BUILD SUCCESS" at the end

---

## 4. Frontend Setup

### Step 4.1: Install Frontend Dependencies

1. **Open a NEW Command Prompt window**

2. **Navigate to frontend folder:**
   ```cmd
   cd C:\Users\YourName\Documents\AttendanceTracker\frontend
   ```

3. **Install dependencies:**
   ```cmd
   npm install
   ```
   - This will download all required packages
   - **Wait 2-5 minutes**
   - You should see a progress bar and no errors

---

## 5. Running the Application

### Step 5.1: Start Backend Server

1. **In the first Command Prompt (backend folder):**
   ```cmd
   mvn spring-boot:run
   ```
   - Wait for the message: "Started AttendanceTrackerApplication"
   - Backend will run on: `http://localhost:8080`
   - **Keep this window open!**

---

### Step 5.2: Start Frontend Server

1. **In the second Command Prompt (frontend folder):**
   ```cmd
   npm run dev
   ```
   - Wait for the message showing local URL
   - Frontend will run on: `http://localhost:5173`
   - **Keep this window open!**

---

### Step 5.3: Access the Application

1. **Open your web browser** (Chrome, Edge, Firefox)

2. **Go to:** `http://localhost:5173`

3. **Login with default admin credentials:**
   - Username: `admin`
   - Password: `admin123`

4. **You're ready to use the application!**

---

## 6. Default Login Credentials

### Admin Account
- **Username:** `admin`
- **Password:** `admin123`

### Teacher & Student Accounts
- Created by admin through the dashboard
- Username and password are auto-generated (both are the same)
- Admin will see the credentials after creating accounts

---

## 7. Troubleshooting

### Problem: "java is not recognized"
**Solution:**
- Verify JAVA_HOME is set correctly
- Restart Command Prompt after setting environment variables
- Check if `%JAVA_HOME%\bin` is in PATH

---

### Problem: "mvn is not recognized"
**Solution:**
- Verify MAVEN_HOME is set correctly
- Restart Command Prompt
- Check if `%MAVEN_HOME%\bin` is in PATH

---

### Problem: "Port 8080 already in use"
**Solution:**
- Another application is using port 8080
- Find and close that application, OR
- Change port in `backend\src\main\resources\application.properties`:
  ```properties
  server.port=8081
  ```

---

### Problem: "Cannot connect to database"
**Solution:**
- Verify MySQL is running (search "Services" in Windows, find MySQL80, ensure it's "Running")
- Check database name is `attendance_db`
- Verify username and password in `application.properties`
- Ensure MySQL is running on port 3306

---

### Problem: Frontend shows blank page
**Solution:**
- Check if backend is running (should see logs in backend Command Prompt)
- Clear browser cache (`Ctrl + Shift + Delete`)
- Try opening in Incognito/Private mode
- Check browser console for errors (`F12` key)

---

### Problem: "npm install" fails
**Solution:**
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again
- Ensure you have stable internet connection

---

## 8. Stopping the Application

### To Stop Backend:
- Go to the backend Command Prompt window
- Press `Ctrl + C`
- Type `Y` and press Enter

### To Stop Frontend:
- Go to the frontend Command Prompt window
- Press `Ctrl + C`
- Type `Y` and press Enter

---

## 9. Restarting the Application

1. **Start Backend:**
   ```cmd
   cd C:\Users\YourName\Documents\AttendanceTracker\backend
   mvn spring-boot:run
   ```

2. **Start Frontend (in new Command Prompt):**
   ```cmd
   cd C:\Users\YourName\Documents\AttendanceTracker\frontend
   npm run dev
   ```

3. **Open browser:** `http://localhost:5173`

---

## 10. Important Notes

✅ **Always start backend BEFORE frontend**

✅ **Keep both Command Prompt windows open while using the application**

✅ **Don't close the browser tab while marking attendance**

✅ **MySQL service must be running**

✅ **Use Chrome or Edge browser for best experience**

✅ **Backup your database regularly**

---

## 11. Getting Help

If you encounter issues not covered in this guide:

1. Check the error message in Command Prompt
2. Verify all prerequisites are installed correctly
3. Ensure all environment variables are set
4. Restart your computer and try again
5. Contact technical support with:
   - Screenshot of the error
   - Steps you followed
   - Your Windows version

---

## 12. System Requirements

- **OS:** Windows 11 (64-bit)
- **RAM:** Minimum 4GB (8GB recommended)
- **Disk Space:** 2GB free space
- **Internet:** Required for initial setup only

---

**🎉 Congratulations! Your Attendance Tracker is now set up and ready to use!**

---

*Last Updated: 2024*
*Version: 1.0*
