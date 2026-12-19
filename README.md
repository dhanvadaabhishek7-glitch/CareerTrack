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
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── package-lock.json
├── server/
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── .env.example
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── screenshots/
│   ├── 01-dashboard.png
│   ├── 02-edit-application.png
│   └── 03-delete-application.png
├── .gitignore
├── README.md
└── AI_DEVELOPMENT_LOG.md
```

## Screenshots

### Dashboard
![CareerTrack Dashboard](screenshots/01-dashboard.png)

### Edit Application
![Edit Application](screenshots/02-edit-application.png)

### Delete Application
![Delete Application](screenshots/03-delete-application.png)

## Application Architecture

CareerTrack follows a client-server architecture using the MERN stack.

- React.js provides the user interface and dashboard.
- Node.js and Express.js handle API requests and application logic.
- MongoDB Atlas stores placement application data.
- Mongoose manages database models and validation.
- REST APIs connect the frontend and backend.

### Application Workflow

1. User enters company, job role, and application status.
2. React sends an HTTP request to the Express backend.
3. Express processes the request and interacts with MongoDB.
4. MongoDB stores or retrieves application data.
5. The backend returns a JSON response.
6. React updates the dashboard and application list.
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

## Known Limitations

- The application currently does not include user authentication.
- The API is designed for a single-user demonstration and does not separate data between users.
- Search, filtering, and application reminders are not implemented.
- The backend requires a valid MongoDB Atlas connection to run.
- CORS configuration should be restricted before production deployment.

## AI Development Experience – CodeZero

CodeZero AI IDE was used during the development of CareerTrack to support planning, implementation, and code review.

The following development activities were performed:

1. **Architecture Planning:** Used CodeZero to propose the MERN project folder structure.
2. **Frontend–Backend Integration:** Used CodeZero to help connect React components with Express REST APIs.
3. **Code Review:** Used CodeZero to review the project and identify potential bugs, validation improvements, and security considerations.

All AI-generated suggestions were reviewed. Application functionality was independently verified through manual testing.

For detailed prompts, activities, and verification outcomes, see [AI Development Log](AI_DEVELOPMENT_LOG.md).
## Author

**Abhishek**

GitHub: [dhanvadaabhishek7-glitch](https://github.com/dhanvadaabhishek7-glitch)

---

This project was developed as a student placement management application using the MERN stack.

