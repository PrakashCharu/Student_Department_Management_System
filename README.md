# Student & Department Management System

## 1. Project Overview

The Student & Department Management System is a web-based application developed to manage student records and department information. It provides functionality for adding, viewing, updating, deleting, searching, and filtering records.

The project is developed using two independent Django projects. The backend handles database operations, validation, and REST APIs, while the client provides the user interface and communicates with the backend using JavaScript Fetch API.

## 2. Technologies Used

- **Backend:** Python, Django 6.x, Django REST Framework
- **Frontend:** Django, HTML5, CSS3, JavaScript
- **Database:** MySQL
- **API Communication:** Fetch API
- **API Testing:** Postman
- **Database Management:** MySQL Workbench

## 3. Project Structure

```text
StudentDepartmentManagementSystem/
│
├── backend/
│   ├── StudentManagementProject/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── views.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   │
│   ├── departments/
│   │   ├── migrations/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── admin.py
│   │
│   ├── students/
│   │   ├── migrations/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── admin.py
│   │
│   ├── .env
│   ├── manage.py
│   └── requirements.txt
│
├── client/
│   ├── StudentManagementClient/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   │
│   ├── portal/
│   │   ├── templates/portal/
│   │   │   ├── base.html
│   │   │   ├── dashboard.html
│   │   │   ├── department_list.html
│   │   │   ├── department_form.html
│   │   │   ├── department_detail.html
│   │   │   ├── student_list.html
│   │   │   ├── student_form.html
│   │   │   └── student_detail.html
│   │   │
│   │   ├── static/
│   │   │   ├── css/style.css
│   │   │   └── js/
│   │   │       ├── departments.js
│   │   │       ├── department_form.js
│   │   │       ├── department_detail.js
│   │   │       ├── students.js
│   │   │       ├── student_form.js
│   │   │       └── student_detail.js  
│   │   │       └── dashboard.js        
│   │   │
│   │   ├── config.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── models.py
│   │
│   ├── manage.py
│   └── requirements.txt
│
├── postman/
│   └── Student_Department_Management_System.postman_collection.json
│
├── screenshots/
│   └── postman_api_test_screenshots
│   └── web_pages and templates screenshots
|
├── .gitignore
|
└── README.md
```

## 4. Main Features

### Department Management
- Add, view, update, and delete departments.
- Search departments and filter by active status.
- View department details and associated student count.
- Prevent deletion of departments containing students.

### Student Management
- Register, view, update, and delete student records.
- Search students and filter by department or status.
- Assign students to departments and transfer them to other active departments.
- View individual student profiles.

### Dashboard
- Display student and department statistics.
- Show department-wise student information.

### Validation
- Required field and unique value validation.
- Email and 10-digit phone number validation.
- Student age and date validation.
- Percentage validation between 0 and 100.
- Department assignment and deletion restrictions.

## 5. Database Configuration

The project uses MySQL with the following database:

**Database name:** `student_management_db`

Create the database using MySQL Workbench or execute:

```sql
CREATE DATABASE student_management_db;
```

Create a `.env` file inside the `backend/` directory:

```env
DB_NAME=student_management_db
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_HOST=127.0.0.1
DB_PORT=3306
```

Replace the password with your local MySQL password.

## 6. Installation and Execution

### Step 1: Create and activate the virtual environment

From the project root:

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

### Step 2: Install backend dependencies

```powershell
cd backend
pip install -r requirements.txt
```

### Step 3: Apply database migrations

```powershell
python manage.py migrate
```

### Step 4: Start the backend server

```powershell
python manage.py runserver 8000
```

### Step 5: Install client dependencies

Open a second terminal from the project root:

```powershell
.\venv\Scripts\Activate.ps1
cd client
pip install -r requirements.txt
```

### Step 6: Start the client server

```powershell
python manage.py runserver 8001
```

Both servers must be running to use the application.

## 7. Application and API URLs

| Description | URL |
|---|---|
| Client Application | http://127.0.0.1:8001/ |
| Backend | http://127.0.0.1:8000/ |
| Department API | http://127.0.0.1:8000/api/departments/ |
| Student API | http://127.0.0.1:8000/api/students/ |
| Dashboard API | http://127.0.0.1:8000/api/dashboard/summary/ |

## 8. API Testing

The REST APIs can be tested using Postman. The Postman collection is included in the `postman/` directory.

Testing covers:
- GET, POST, PUT, PATCH, and DELETE operations.
- Department and student CRUD operations.
- Search and filtering.
- Invalid input and duplicate record validation.
- Department deletion protection.
- Dashboard summary retrieval.


## 9. Conclusion

This project demonstrates the development of a full-stack student and department management application using Django, Django REST Framework, MySQL, and frontend web technologies. It provides a structured approach to managing student and department records while maintaining separation between the frontend, backend, and database operations.