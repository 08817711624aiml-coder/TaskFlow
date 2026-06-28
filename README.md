# MERN Task Tracker

A full-stack Task Tracker application built using the MERN stack (MongoDB, Express.js, React, Node.js). 
This project allows users to manage their daily tasks efficiently with features to add, edit, delete, and mark tasks as completed. 
It also includes search, filter, and sorting functionalities for better task management.

## Features

- Add, edit, and delete tasks
- Mark tasks as Pending or Completed
- Set priority (Low, Medium, High)
- Search tasks by title
- Filter tasks by status (All, Pending, Completed)
- Sort tasks by Newest, Oldest, or Priority
- Clean and modern responsive UI
- Toast notifications for user feedback
- Empty state and loading indicators

## Tech Stack

**Frontend:**
- React (Vite)
- Axios
- React Toastify
- Plain CSS

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- dotenv, cors

## Folder Structure

```
TaskFlow/
├── config/              # Database configuration
├── controllers/         # Backend route logic
├── models/              # Mongoose schemas
├── routes/              # Express API routes
├── server.js            # Backend entry point
└── frontend/            # React frontend application
    ├── public/
    └── src/
        ├── components/  # Reusable UI components
        ├── pages/       # Page components
        ├── services/    # API calls using Axios
        ├── styles/      # CSS files
        ├── App.jsx      # Main React component
        └── main.jsx     # Frontend entry point
```

## Installation

### Prerequisites
- Node.js installed
- MongoDB installed locally or a MongoDB Atlas connection string

### Setup

1. Clone the repository and navigate to the project directory:
   ```bash
   cd TaskFlow
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

## Environment Variables

### Backend
Create a `.env` file in the root directory (`TaskFlow/`) and add the following:
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
FRONTEND_URL=http://localhost:5173
```

### Frontend
Create a `.env` file in the `frontend/` directory and add the following:
```
VITE_API_URL=http://localhost:5000
```

## Running Locally

1. Start the backend server (from the root directory):
   ```bash
   npm start
   # or for development with nodemon:
   npm run dev
   ```

2. Start the frontend development server (from the `frontend/` directory):
   ```bash
   npm run dev
   ```

The backend will run on `http://localhost:5000` and the frontend will run on `http://localhost:5173`.

## API Endpoints

- `GET /tasks` - Fetch all tasks
- `POST /tasks` - Create a new task
- `PUT /tasks/:id` - Update an existing task
- `DELETE /tasks/:id` - Delete a task

## Deployment

This project is configured for deployment on Render (Backend) and Vercel (Frontend).

### Backend (Render)
1. Push your code to GitHub.
2. Create a new Web Service on Render.
3. Connect your repository.
4. Set the Build Command to `npm install`.
5. Set the Start Command to `npm start`.
6. Add your Environment Variables (`MONGO_URI`, `FRONTEND_URL`).

### Frontend (Vercel)
1. Import the project into Vercel from your GitHub repository.
2. Set the Root Directory to `frontend`.
3. Add the Environment Variable `VITE_API_URL` pointing to your deployed Render backend URL (e.g., `https://your-backend.onrender.com`).
4. Click Deploy.
