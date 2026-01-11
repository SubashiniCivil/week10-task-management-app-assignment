# Task Management App – Final Capstone Project

## 📌 Project Overview
This is a **full-stack Task Management App** built as part of the **Final Capstone Project**.  
The project implements authentication, role-based access control, and complete CRUD functionality with proper frontend–backend integration.


## 🛠️ Tech Stack

### Frontend
- React
- CSS (custom styling)
- Fetch API
- JWT Authentication

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcrypt.js


## 🔐 Authentication Features
- User Registration
- User Login with JWT
- Secure token storage in browser
- Protected routes
- Logout functionality


## 👥 Role-Based Access Control
Two roles are implemented:

### 👤 User
- Can create tasks
- Can view **only their own tasks**
- Can update and delete **only their own tasks**

### 🛡️ Admin
- Can view **all users’ tasks**
- Can update and delete **any task**
- Admin access is enforced at backend level


## 📋 Core CRUD Module (Tasks)

### Task Features
- Create Task
- Read Tasks
- Update Task Status (Pending / Completed)
- Delete Task

All CRUD operations are fully connected between frontend and backend.


## ✅ Validation & Error Handling
- Backend validation for required fields
- Frontend form validation
- Meaningful error messages
- Graceful handling of API errors

## 📂 Project Structure
     
            task-management-app/
        │
        ├── backend/
        │ ├── models/
        │ ├── routes/
        │ ├── middleware/
        │ ├── server.js
        │ └── .env
        │
        ├── frontend/
        │ ├── src/
        │ │ ├── pages/
        │ │ ├── services/
        │ │ ├── styles/
        │ │ └── App.js
        │ └── package.json
        │
        └── README.md

## ▶️ How to Run the Project

### Backend
    cd backend
    npm install
    npx nodemon server.js
### Frontend
    cd frontend
    npm install
    npm start

🧪 Testing Credentials
    
     Normal User
         Email: suba@test.com
         Password: 123456

     Admin User
         Email: admin@test.com
         Password: admin123 


Task Management App – (Advanced Features & Security)

This phase enhances the application to behave correctly in real-world scenarios by adding advanced workflows, strict validation, security best practices, and centralized error handling.

✅ Status-Based Workflow

Added a status field to tasks with valid states:

        pending

        in-progress

        completed

Tasks are created with a default pending status.

Implemented a dedicated API to update task status.

Displayed task status clearly on the UI using color-coded badges.

Status can be updated dynamically from the dashboard.

🔐 Ownership & Role-Based Access Control

Implemented strict ownership rules:

        Admin users can view, update, and delete all tasks.

        Normal users can access only their own tasks.

        Backend enforces authorization checks for update and delete operations.

       Unauthorized actions return proper error messages (403 Forbidden).

🧪 Backend Validation

Added validation for create and update APIs:

        Required fields validation

        Minimum length constraints

        MongoDB ObjectId validation

        Invalid data is rejected before reaching the database.

        Meaningful validation error messages are returned to the client.

🧠 Centralized Error Handling

        Implemented a centralized error-handling middleware.

        All API errors return:

        Proper HTTP status codes

        Clear, consistent error messages

        Prevents server crashes caused by unhandled errors.

        Frontend gracefully displays backend validation and authorization errors.

🛡️ Security Enhancements

Added Helmet to secure HTTP headers.

Implemented API rate limiting to prevent abuse and brute-force attacks.

All sensitive routes are protected using JWT authentication.

        Handles:

        Missing tokens

        Invalid tokens

        Expired tokens

Secure error responses are returned for authentication failures.



