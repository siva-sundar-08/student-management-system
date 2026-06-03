# Student Management System

Full-stack Student Management System built with:

- Frontend: ReactJS with Create React App
- Styling: Bootstrap 5
- Backend: Spring Boot REST API
- Database: MySQL (XAMPP/phpMyAdmin compatible)

## Folder Structure

```text
student-management-system/
├── backend/
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/example/studentmanagement/
│       │   ├── config/
│       │   ├── controller/
│       │   ├── dto/
│       │   ├── entity/
│       │   ├── exception/
│       │   ├── repository/
│       │   ├── service/
│       │   └── StudentManagementApplication.java
│       └── resources/
│           └── application.properties
├── database/
│   └── schema.sql
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.css
│   │   ├── App.js
│   │   ├── index.css
│   │   └── index.js
│   ├── .env.example
│   └── package.json
└── README.md
```

## Features

- Student list page with search and filters
- Add and edit student form
- Course management CRUD page
- Department management CRUD page
- Student assignment to one course and one department
- Axios API integration
- CORS enabled for `http://localhost:3000`

## Backend API Endpoints

Base URL: `http://localhost:8080`

### Students

- `GET /students`
  Optional query params:
  `name`, `courseId`, `departmentId`
- `GET /students/{id}`
- `POST /students`
- `PUT /students/{id}`
- `DELETE /students/{id}`

Example student request body:

```json
{
  "name": "Arun Kumar",
  "email": "arun@example.com",
  "courseId": 1,
  "departmentId": 2
}
```

### Courses

- `GET /courses`
- `GET /courses/{id}`
- `POST /courses`
- `PUT /courses/{id}`
- `DELETE /courses/{id}`

Example course request body:

```json
{
  "courseName": "B.Sc Computer Science"
}
```

### Departments

- `GET /departments`
- `GET /departments/{id}`
- `POST /departments`
- `PUT /departments/{id}`
- `DELETE /departments/{id}`

Example department request body:

```json
{
  "departmentName": "Computer Science"
}
```

## Entity Relationship

- Student -> Many-to-One -> Course
- Student -> Many-to-One -> Department

Tables:

- `students(id, name, email, course_id, department_id)`
- `courses(id, course_name)`
- `departments(id, department_name)`

## Local Setup

### 1. Start MySQL from XAMPP

1. Open XAMPP Control Panel.
2. Start `Apache` and `MySQL`.
3. Open `http://localhost/phpmyadmin`.
4. Import [`database/schema.sql`](/Users/sivasundargmail.com/student-management-system/database/schema.sql) if you want to create tables manually.

Notes:

- The backend is also configured with `createDatabaseIfNotExist=true` and `spring.jpa.hibernate.ddl-auto=update`, so Spring Boot can create/update the schema automatically.
- Default MySQL credentials in XAMPP are usually:
  Username: `root`
  Password: empty

### 2. Run the Spring Boot backend

Prerequisites:

- Java 17+ installed
- Maven installed and available as `mvn`

Commands:

```bash
cd backend
mvn spring-boot:run
```

Backend config file:

- [`backend/src/main/resources/application.properties`](/Users/sivasundargmail.com/student-management-system/backend/src/main/resources/application.properties)

Optional environment variables:

- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`

The backend runs on `http://localhost:8080`.

### 3. Run the React frontend

Commands:

```bash
cd frontend
npm install
npm start
```

Optional frontend env file:

```bash
cp .env.example .env
```

Set `REACT_APP_API_BASE_URL=http://localhost:8080` if needed.

The frontend runs on `http://localhost:3000`.

## How the Frontend Works

- `StudentListPage` shows all students in a table.
- Search by student name is sent as `name` query param.
- Course and department dropdowns filter by `courseId` and `departmentId`.
- `StudentFormPage` handles both create and update flows.
- `CourseManagementPage` and `DepartmentManagementPage` provide inline CRUD operations.

## Verification

- Frontend CRA production build completed successfully with `npm run build`.
- Backend was scaffolded completely, but local Maven is not installed in this environment, so the Spring Boot project was not compiled here.
