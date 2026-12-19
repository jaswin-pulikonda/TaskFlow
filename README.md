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

## Technologies Used

**Frontend:**
- React.js
- Vite
- CSS

**Backend:**
- Node.js
- Express.js

**Database:**
- MongoDB Atlas

## Project Structure

- `config/` – Database configuration
- `models/` – MongoDB task model
- `routes/` – Task API routes
- `frontend/` – React frontend application
- `server.js` – Backend server entry point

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
node server.js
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
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Environment Variables

The application requires:

- `MONGO_URI` – MongoDB Atlas connection string
- `PORT` – Backend server port

## Author

Developed as part of the Frigga Cloud Internship Assessment.