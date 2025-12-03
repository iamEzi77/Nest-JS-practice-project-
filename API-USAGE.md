# Course Enrollment API - Quick Reference

## Authentication

First, login to get a JWT token:

```bash
POST http://localhost:3000/login
Content-Type: application/json

{
  "email": "student@test.com",
  "password": "password123"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## Enroll in Courses

```bash
PATCH http://localhost:3000/courses/enroll
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "studentId": 5,
  "courseEnrolled": ["CS101", "CS102"],
  "courseDisEnrolled": []
}
```

## Disenroll from Courses

```bash
PATCH http://localhost:3000/courses/enroll
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "studentId": 5,
  "courseEnrolled": [],
  "courseDisEnrolled": ["CS101"]
}
```

## Enroll and Disenroll Simultaneously

```bash
PATCH http://localhost:3000/courses/enroll
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "studentId": 5,
  "courseEnrolled": ["CS201"],
  "courseDisEnrolled": ["CS101", "CS102"]
}
```

## Using PowerShell

```powershell
# Login
$loginResponse = Invoke-RestMethod -Uri "http://localhost:3000/login" -Method POST -ContentType "application/json" -Body (@{
  email = "student@test.com"
  password = "password123"
} | ConvertTo-Json)

$token = $loginResponse.token

# Enroll in courses
Invoke-RestMethod -Uri "http://localhost:3000/courses/enroll" -Method PATCH -ContentType "application/json" -Headers @{
  Authorization = "Bearer $token"
} -Body (@{
  studentId = 5
  courseEnrolled = @("CS101", "CS102")
  courseDisEnrolled = @()
} | ConvertTo-Json)
```

## Using the Test Script

Run the automated test script:

```bash
node test-enrollment.js
```

This will run all test scenarios automatically.

## Test Credentials

- **Student**: student@test.com / password123
- **Student 2**: student2@test.com / password123
- **Admin**: admin@gmail.com / admin
- **Instructor**: instructor@test.com / admin

## Available Courses

- CS101 - Introduction to Programming
- CS102 - Data Structures
- CS201 - Algorithms
