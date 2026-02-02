# SESD Workshop – CRUD Backend Application (TypeScript)

## 📌 Project Overview

This project is a **full-fledged CRUD backend application** developed as part of the **SESD Workshop Assignment**.  
It is built using **Node.js, Express, TypeScript, and MongoDB**, and follows **Object-Oriented Programming (OOP)** principles with a clean and scalable architecture.

The application manages **Student data** and implements complete **Create, Read, Update, and Delete (CRUD)** operations.

---

## 🛠 Tech Stack

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- dotenv

---

## 🧱 Architecture (OOP Based)

The project follows a **layered OOP architecture**:
Routes → Controllers → Services → Repositories → Database


### Layer Responsibilities

- **Routes**  
  Define API endpoints and route requests.

- **Controllers**  
  Handle HTTP requests and responses.

- **Services**  
  Contain business logic.

- **Repositories**  
  Handle database operations only.

- **Models**  
  Define MongoDB schemas using Mongoose.

This separation of concerns ensures **maintainability, scalability, and clean code structure**.

---

## 📂 Folder Structure
src/
├── config/
│ └── db.ts
├── controllers/
│ └── student.controller.ts
├── services/
│ └── student.service.ts
├── repositories/
│ └── student.repository.ts
├── models/
│ └── student.model.ts
├── routes/
│ └── student.routes.ts
├── middlewares/
│ └── error.middleware.ts
├── utils/
│ └── ApiError.ts
├── app.ts
└── server.ts


---

## ✨ Features Implemented

### Core CRUD Features
- Create a student
- Fetch all students
- Fetch a student by ID
- Update student details
- Delete a student

### Additional Features
- Type safety using TypeScript
- Clean error handling middleware
- Environment variable management
- Modular and extensible codebase

### Bonus (Extendable)
- Authentication using JWT
- Input validation
- Search, filtering, sorting, and pagination

---

## 🔗 API Endpoints

### Create Student
POST /students

### Get All Students
GET /students

### Get Student by ID
GET /students/:id

### Update Student
PUT /students/:id

### Delete Student
DELETE /students/:id


---

## ⚙️ Environment Variables

Create a `.env` file in the root directory and add:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/sesd_db
JWT_SECRET=sesd_secret
