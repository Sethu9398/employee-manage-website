Employee Management System
Task ID: FS-001  |  Level: Intermediate  |  Duration: 6–8 hours
1. Objective
Build a locally runnable full-stack application that allows users to create, view, update and delete employee records. All operations must persist in a SQL database through REST APIs.
2. Technology stack
Frontend: React.js (functional components, hooks, Fetch or Axios). Backend: Python FastAPI and Pydantic. Database: SQL Server, PostgreSQL, MySQL or SQLite (choose one familiar SQL database). SQLAlchemy or parameterized SQL may be used. Testing: Swagger UI or Postman.
3. Functional requirements
•	Display all employees in a table with Edit and Delete actions.
•	Add an employee using a form; show validation errors and success feedback.
•	Edit an existing employee with prefilled values and save changes.
•	Delete an employee after confirmation; refresh the list after each successful operation.
•	Display loading, empty-list and API error states.
4. Database design — Employees
Field	Type (logical)	Rules
id	Integer	Primary key, auto-generated
name	String (100)	Required, non-blank
email	String (150)	Required, valid, unique
department	String (100)	Required, non-blank
designation	String (100)	Required, non-blank
joining_date	Date	Required, not in future
Use a database-level unique constraint on email. Include a schema script or documented table initialization. Use sample data only.

 5. Backend API requirements
Method	Endpoint	Expected success
GET	/api/employees	200 — list (empty array if none)
GET	/api/employees/{id}	200 — employee details
POST	/api/employees	201 — created employee
PUT	/api/employees/{id}	200 — updated employee
DELETE	/api/employees/{id}	204 — no response body
Return 422 for invalid input, 404 for missing records, 409 for duplicate email, and a safe 500 response for unexpected server errors. Handle database exceptions and roll back failed transactions where applicable. Configure CORS for the local React origin; keep credentials outside source code.
6. Frontend requirements
Use a single employee management page with an Add Employee button, employee table and reusable add/edit form (inline or modal). Include field validation, cancel action, delete confirmation and readable feedback. Basic CSS or a familiar UI library is sufficient. Do not use hardcoded records as the final data source.
7. Suggested implementation schedule
Activity	Time
Project setup and database schema	45 min
FastAPI CRUD and validation	2 hr
React UI and forms	1 hr 30 min
API integration	1 hr 15 min
Testing and bug fixes	1 hr
README and submission	30 min
Total planned effort	7 hr
Use any remaining time for fixes. Optional only after core completion: client-side search by name or department.
8. Scope exclusions
No login, roles, deployment, pagination, file uploads, dashboards or complex architecture are required.

 9. Acceptance criteria
•	Create a valid employee and verify the record appears in the table and database.
•	Refresh the browser and confirm saved data remains available.
•	Edit employee details and verify the updated values persist.
•	Cancel a delete and verify the record remains; confirm a delete and verify removal.
•	Reject missing fields, invalid email, future joining date and duplicate email.
•	Return 404 for an unknown employee ID; display useful feedback when the API is unavailable.
•	Run frontend and backend locally using the submitted README instructions.
10. Submission requirements
•	Git repository link containing frontend/ and backend/ folders.
•	README with prerequisites, database setup, environment variable names and run commands.
•	Backend dependency file (requirements.txt or pyproject.toml) and frontend package.json.
•	Database schema or initialization instructions; .env.example without real secrets.
•	Screenshots of the employee list and add/edit form; Swagger or Postman evidence of CRUD tests.
•	Brief note on completed features, known issues and any incomplete work.
11. Evaluation criteria
Assessment area	Marks
Backend CRUD and HTTP responses	25
React UI and API integration	25
SQL design and persistence	15
Validation and exception handling	15
Code readability and structure	10
Testing, README and demonstration	10
Total	100
12. Completion expectation
Submit by the end of the assigned working day. Be prepared to demonstrate the complete CRUD flow and explain the React-to-API-to-database interaction, validation and error handling. Prioritize working functionality over visual polish.
