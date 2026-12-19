# TaskFlow – Task Management System

TaskFlow is a MERN stack task management application that helps users organize, track, and manage their daily tasks. Users can create, view, update, delete, search, and filter tasks through a simple and responsive dashboard.

## Features

- Create new tasks with a title and description.
- Edit existing tasks.
- Delete tasks.
- Set task priority: Low, Medium, or High.
- Track task status: Pending, In Progress, or Completed.
- Add due dates to tasks.
- Search tasks.
- Filter tasks by status.
- View dashboard statistics for total, completed, in-progress, and pending tasks.
- Validate task information and display error messages.
- Store tasks in MongoDB so they remain available after refreshing the page.

## Technologies Used

**Frontend**
- React.js
- Vite
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Code0 VS Code Extension

## Project Architecture

TaskFlow follows a simple MERN stack architecture:

1. The React frontend provides the user interface.
2. Axios sends HTTP requests from the frontend to the Express backend.
3. Express routes direct requests to the appropriate controller functions.
4. Controllers validate input and perform task operations.
5. Mongoose communicates with MongoDB.
6. MongoDB Atlas stores the task data.

## Project Structure

```text
taskflow/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── .gitignore
```

## Installation and Setup

### Prerequisites

- Node.js and npm installed.
- MongoDB Atlas account or another MongoDB database.
- Git installed.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd taskflow
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with the actual GitHub repository URL after publishing the project.

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` folder.

Add the following configuration:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the placeholder with your own MongoDB connection string. Do not share or commit your actual database credentials.

### 4. Start the backend

From the `server` folder, run:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

From the `client` folder, run:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

Keep both frontend and backend terminals running while using the application.

## API Endpoints

The backend provides the following task APIs:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Validation and Error Handling

The backend includes validation and error handling for:

- Missing or empty task titles.
- Task titles longer than 100 characters.
- Invalid priority and status values.
- Invalid due dates.
- Invalid task IDs.
- Tasks that cannot be found.
- Invalid request bodies.
- MongoDB validation and duplicate-key errors.

The API returns appropriate HTTP error responses, including HTTP 400 for invalid input and HTTP 404 when a task cannot be found.

## Testing Performed

The following workflows were manually tested during development:

- Creating a task.
- Editing an existing task.
- Deleting a task.
- Checking that tasks remain stored after refreshing the page.
- Searching for tasks.
- Filtering tasks by status.
- Checking dashboard statistics.
- Submitting a task without a title and verifying the validation message.
- Sending an invalid task request to the backend and verifying the HTTP 400 response.

Example validation test result:

```json
{
  "message": "Validation error",
  "errors": ["Task title is required"]
}
```

Automated tests have not yet been added.

## AI Tool Experience – Code0

The Code0 VS Code Extension was used as a development assistant during this project. I reviewed its suggestions and independently checked the relevant code and application behavior.

### Activity 1: Understanding the MERN Architecture

- Asked Code0 to explain the project architecture and how the React frontend communicates with the Express backend and MongoDB.
- Reviewed its explanation against the actual project files.
- Outcome: Improved my understanding of the application structure without modifying code.

### Activity 2: Backend Validation Review

- Asked Code0 to review backend validation and error handling.
- It identified areas for improvement, including invalid task IDs, missing titles, invalid enum values, and due-date validation.
- Reviewed the suggested changes and tested the task operations.
- Outcome: Improved backend validation and clearer error responses.

### Activity 3: Final Project Quality Review

- Asked Code0 to review the project for code quality, functionality, and possible improvements.
- Reviewed its findings and considered suggestions such as authentication, pagination, and additional automated tests.
- Outcome: Identified future improvements while keeping the current project focused on its required functionality. This review did not modify project files.

### Activity 4: Backend Error Handling Improvements

- Used Code0 to improve backend handling of invalid request bodies, Mongoose validation errors, and duplicate-key errors.
- Reviewed the modified controller and checked JavaScript syntax.
- Independently tested creating, editing, and deleting tasks, as well as an invalid empty-title request.
- Outcome: Improved backend error handling while preserving the existing CRUD functionality.

## Current Limitations and Future Improvements

- User authentication and authorization are not implemented.
- Automated test coverage has not yet been added.
- Search and status filtering are currently handled on the frontend.
- The application is intended as a learning and demonstration project, not a production-ready service.

Possible future improvements include authentication, automated testing, pagination, and more advanced filtering.

## Screenshots and Demo

Screenshots and a live demo link can be added here after they are prepared and published.

---

**Project:** TaskFlow – Task Management System  
**Built with:** MongoDB, Express.js, React.js, and Node.js  
**Purpose:** MERN Stack Development Assessment – Frigga Cloud Labs