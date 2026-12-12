# Student Management REST API

A RESTful API built using Node.js, Express.js, and MySQL to manage student records.

## Technologies Used
- Node.js
- Express.js
- MySQL
- mysql2
- dotenv

## Features
- Create a new student
- Retrieve all students
- Retrieve a student by ID
- Update student details
- Delete a student

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ragavofficial17/Week3-Student-Management-API.git
   ```

2. Navigate to the project folder:
   ```bash
   cd Week3-Student-Management-API
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file in the project root and configure your database credentials:
   ```env
   DB_HOST=localhost
   DB_USER=your_mysql_username
   DB_PASSWORD=your_mysql_password
   DB_NAME=student_management
   ```

5. Start the server:
   ```bash
   npm start
   ```

The server runs on port 5000.

## Database
Create a MySQL database named `student_management` before starting the application.

## Author
Ragav