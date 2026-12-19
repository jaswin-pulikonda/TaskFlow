# TaskFlow – Task Management Application

TaskFlow is a simple and responsive task management application built using the MERN stack. It helps users organize, manage, and track their daily tasks efficiently.

## Features

- Create new tasks
- View all tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as Pending or Completed
- Set task priorities (High, Medium, Low)
- Filter tasks by status and priority
- Dashboard with task statistics
- Responsive user interface
- Input validation and error handling

## Technologies Used

**Frontend:**
- React.js
- Vite
- CSS
- Axios

**Backend:**
- Node.js
- Express.js

**Database:**
- MongoDB Atlas
- Mongoose

## Application Architecture

TaskFlow follows a client-server architecture using the MERN stack.

```text
       React.js Frontend
               |
               | HTTP Requests
               |
               v
      Node.js + Express.js
           Backend
               |
               | Mongoose
               |
               v
        MongoDB Atlas
           Database
```

### Architecture Components

- **Frontend:** React.js provides the user interface and handles user interactions.
- **Backend:** Node.js and Express.js handle API requests and application logic.
- **Database:** MongoDB Atlas stores task information.
- **API Communication:** REST APIs connect the frontend and backend.
- **Database Integration:** Mongoose manages communication between the backend and MongoDB Atlas.

## Project Structure

```text
TaskFlow/
│
├── config/
│   └── db.js
│
├── models/
│   └── Task.js
│
├── routes/
│   └── taskRoutes.js
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── taskApi.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   └── package.json
│
├── screenshots/
│   ├── dashboard.png
│   └── tasks.png
│
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## Screenshots

### Dashboard

![TaskFlow Dashboard](screenshots/dashboard.png)

### Task Management

![TaskFlow Tasks](screenshots/tasks.png)

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/jaswin-pulikonda/TaskFlow.git
cd TaskFlow
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the placeholder with your MongoDB Atlas connection string.

### 4. Start the backend server

```bash
npm start
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a single task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Testing

The application was manually checked for the following workflows:

- Creating and viewing tasks
- Editing existing tasks
- Updating task status
- Filtering tasks by status and priority
- Deleting tasks
- Backend API response
- MongoDB Atlas connectivity
- Frontend production build

## Environment Variables

The application requires:

- `MONGO_URI` – MongoDB Atlas connection string
- `PORT` – Backend server port (default: 5000)

**Note:** The `.env` file is excluded from Git using `.gitignore`. Do not upload database credentials to GitHub.

## AI Development Tool Experience

Code0 was attempted as part of the assessment workflow. However, provider connection and usage quota issues prevented completing meaningful Code0-assisted development activities.

The application was implemented, reviewed, and tested independently. No Code0-generated code or completed Code0 tasks are claimed.

## Known Limitations

- The application currently does not include user authentication.
- Tasks are not separated by individual user accounts.
- Automated test cases have not been implemented.

## Author

Developed as part of the Frigga Cloud Internship Assessment.