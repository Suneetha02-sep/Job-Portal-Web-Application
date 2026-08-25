# Mini Job Portal

A full-stack **MERN Job Portal** that allows recruiters to create and manage job postings and enables candidates to search, filter, and apply for jobs.

The project demonstrates REST API development, MongoDB integration, CRUD operations, search and filtering, and React frontend integration.

## 🚀 Features

### Job Management

* Create a new job posting
* View all available jobs
* View detailed information about a job
* Edit existing job postings
* Delete job postings
* Job fields include:

  * Job Title
  * Company Name
  * Location
  * Job Type
  * Salary
  * Full Description

### Search & Filtering

* Search jobs by:

  * Job title
  * Company name
* Filter jobs by job type:

  * Full Time
  * Part Time
  * Contract

### Job Applications

* Apply for a job
* Submit applicant details:

  * Name
  * Email
  * Phone
  * Resume
* Store applications in MongoDB
* View all applications submitted for a specific job
* Display applicant name, email, phone number, and application date

### API Features

The backend provides RESTful APIs for:

* Job CRUD operations
* Job search and filtering
* Job applications
* Viewing applications for a specific job

## 🛠️ Tech Stack

### Frontend

* React
* React Router
* Axios
* Vite
* JavaScript
* HTML
* CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

### Development & Testing

* Postman
* Visual Studio Code
* Git & GitHub

## 📁 Project Structure

```text
Mini-Job-Portal/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   └── jobs/
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── CreateJob.jsx
│   │   │   ├── EditJob.jsx
│   │   │   ├── JobDetails.jsx
│   │   │   ├── Applications.jsx
│   │   │   └── ViewApplications.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── jobService.js
│   │   │   └── applicationService.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── controllers/
│   │   ├── jobController.js
│   │   └── applicationController.js
│   │
│   ├── models/
│   │   ├── Job.js
│   │   └── Application.js
│   │
│   ├── routes/
│   │   └── jobRoutes.js
│   │
│   ├── server.js
│   └── package.json
│
└── README.md
```

## 🔗 API Endpoints

### Jobs

| Method | Endpoint        | Description      |
| ------ | --------------- | ---------------- |
| GET    | `/api/jobs`     | Get all jobs     |
| POST   | `/api/jobs`     | Create a new job |
| GET    | `/api/jobs/:id` | Get job by ID    |
| PUT    | `/api/jobs/:id` | Update a job     |
| DELETE | `/api/jobs/:id` | Delete a job     |

### Search & Filter

Jobs can be searched and filtered through query parameters.

```text
GET /api/jobs?search=developer
```

```text
GET /api/jobs?jobType=Full%20Time
```

Search can match both job title and company name.

### Applications

| Method | Endpoint                     | Description                |
| ------ | ---------------------------- | -------------------------- |
| POST   | `/api/jobs/:id/apply`        | Apply for a job            |
| GET    | `/api/jobs/:id/applications` | Get applications for a job |

## ⚙️ Installation & Setup

### 1. Install Backend Dependencies

Open a terminal in the `server` directory:

```bash
cd server
npm install
```

### 2. Configure Environment Variables

Create a `.env` file inside the `server` directory.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Do not commit your actual MongoDB connection string to GitHub.

### 3. Start the Backend

```bash
npm run dev
```

The backend should run on:

```text
http://localhost:5000
```

### 4. Install Frontend Dependencies

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
```

### 5. Start the Frontend

```bash
npm run dev
```

The frontend will normally run on:

```text
http://localhost:5173
```

## 🧪 API Testing

The backend APIs were tested using **Postman**.

Tested functionality includes:

* Create Job
* Get All Jobs
* Get Job By ID
* Update Job
* Delete Job
* Search Jobs
* Filter Jobs
* Apply For Job
* Get Applications

Postman environment variables were also used for job IDs during API testing.

## 🔄 Application Flow

```text
User
  ↓
React Frontend
  ↓
Axios API Request
  ↓
Express.js REST API
  ↓
Controller
  ↓
Mongoose
  ↓
MongoDB
```

For example, when a candidate applies for a job:

```text
Apply Form
    ↓
POST /api/jobs/:id/apply
    ↓
Express Controller
    ↓
Application Model
    ↓
MongoDB
```

## 🎯 Learning Outcomes

This project helped demonstrate practical experience with:

* MERN stack development
* REST API design
* CRUD operations
* MongoDB and Mongoose
* React components
* React Router
* Axios API integration
* Search and filtering
* Form handling
* API testing with Postman
* Frontend-backend integration
* Git and GitHub workflow

## 🔮 Future Improvements

The following features can be added in future versions:

* Responsive design improvements
* Loading spinners
* Toast notifications
* Pagination
* Job sorting
* Dark mode
* Resume file upload
* Authentication and authorization
* Recruiter and candidate roles
* Job application status tracking

## 👩‍💻 Author

**Vemagiri Suneetha**

Software Engineer | MERN Stack Developer

---

⭐ If you find this project useful, consider giving the repository a star.
