# CareerTrack – Student Placement Management System

CareerTrack is a web-based placement application tracker that helps students manage and monitor their job applications in one place.

Students can add companies, record job roles, track application statuses, update application details, and delete applications.

## Features

- Add new job applications.
- View all saved applications.
- Edit existing application details.
- Delete applications.
- Track application statuses:
  - Applied
  - Interview
  - Selected
  - Rejected
- Dashboard displaying total applications and status-wise counts.
- MongoDB database persistence.
- Error handling for API requests.

## Technology Stack

**Frontend**
- React.js
- Vite
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB Atlas
- Mongoose

**Development Tools**
- Visual Studio Code
- Git and GitHub
- CodeZero AI IDE

## Project Structure

```text
CareerTrack/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── server.js
│   └── package.json
│
├── .env.example
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/dhanvadaabhishek7-glitch/CareerTrack.git
cd CareerTrack
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend:

```bash
node server.js
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:5000/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get all applications |
| POST | `/` | Add an application |
| PUT | `/:id` | Update an application |
| DELETE | `/:id` | Delete an application |

## Database

CareerTrack uses MongoDB Atlas to store application information.

Each application contains:

- Company name
- Job role
- Application status
- Creation and update timestamps

## Learning Outcomes

Through this project, I gained practical experience with:

- Building a React frontend.
- Developing REST APIs using Express.js.
- Connecting MongoDB using Mongoose.
- Performing CRUD operations.
- Integrating frontend and backend.
- Using Git and GitHub for version control.
- Using AI-assisted development tools and independently testing application functionality.

## Future Improvements

- User authentication and login.
- Search and filter applications.
- Application deadlines and reminders.
- Improved dashboard analytics.

## Author

**Abhishek**

GitHub: [dhanvadaabhishek7-glitch](https://github.com/dhanvadaabhishek7-glitch)

---

This project was developed as a student placement management application using the MERN stack.