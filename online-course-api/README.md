#  Online Course Platform API

A RESTful backend API for an online learning platform where instructors
create courses and students enroll, learn, and interact.

------------------------------------------------------------------------

# Features

-   Authentication with JWT\
-   Role-based authorization (Instructor / Student)\
-   Course management\
-   Lesson management\
-   Course enrollment\
-   Lesson comments\
-   Course search\
-   Pagination\
-   Input validation\
-   Centralized error handling

------------------------------------------------------------------------

## Tech Stack

  Technology   Usage
  ------------ -------------------
  Node.js      Runtime
  Express.js   Backend framework
  MongoDB      Database
  Mongoose     ODM
  JWT          Authentication
  bcryptjs     Password hashing

------------------------------------------------------------------------

# Project Structure

online-course-api/ │── config/ │── controllers/ │── middleware/ │──
models/ │── routes/ │── .env │── server.js │── package.json

------------------------------------------------------------------------

##  Getting Started

### 1 Install dependencies

npm install

### 2 Setup environment variables

Create a `.env` file:

PORT=5000\
MONGO_URI=mongodb://127.0.0.1:27017/online-course\
JWT_SECRET=your_secret_key

### 3 Run the server

npm run dev

Server runs on: http://localhost:5000

------------------------------------------------------------------------

##  Authentication

Use JWT token in protected routes:

Authorization: Bearer `<token>`{=html}

------------------------------------------------------------------------

##  API Endpoints

###  Auth

-   POST /api/auth/register\
-   POST /api/auth/login

###  Courses

-   POST /api/courses\
-   GET /api/courses\
-   GET /api/courses/search?q=keyword\
-   DELETE /api/courses/:id

###  Lessons

-   POST /api/lessons\
-   GET /api/lessons/:courseId

###  Enrollment

-   POST /api/enrollments

###  Comments

-   POST /api/comments\
-   GET /api/comments/:lessonId

------------------------------------------------------------------------

##  Key Concepts

-   RESTful API design\
-   MVC architecture\
-   JWT authentication\
-   Role-based authorization\
-   MongoDB relations using ref\
-   Data population using populate()\
-   Pagination & filtering\
-   Validation using express-validator\
-   Error handling middleware

------------------------------------------------------------------------

##  Author

Reham Mohamed
