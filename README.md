# Research Paper Reading Tracker

🔗 **Live Link:** [https://quickreply-assignment-1.onrender.com/](https://quickreply-assignment-1.onrender.com/)

## Test User Credentials

Use these credentials to sign in and test the application:

```
Email: test@example.com
Password: password123
```

If the user doesn't exist, you can create a new account using the "Sign Up" option on the sign-in page with the same credentials.

---

A full-stack web application for tracking and managing research papers with comprehensive analytics and filtering capabilities.

## About Project

The Research Paper Reading Tracker is a MERN stack application designed to help researchers and students manage their research paper reading workflow. Users can add papers, track their reading progress, apply filters, and view detailed analytics about their reading habits.

### Tech Stack

- **Frontend**: React 18, TypeScript, Material-UI (MUI), Recharts, Axios
- **Backend**: Node.js, Express, TypeScript
- **Database**: MongoDB (Mongoose)
- **Build Tool**: Vite (Frontend), TypeScript Compiler (Backend)
- **Authentication**: JWT (JSON Web Tokens)

## Features

### 1. User Authentication

- ✅ Sign up for new accounts
- ✅ Sign in with email and password
- ✅ JWT-based authentication
- ✅ Protected routes

### 2. Add Research Papers

Add papers with the following fields:

- **Paper Title** (text field)
- **First Author Name** (text field)
- **Research Domain**: Computer Science, Biology, Physics, Chemistry, Mathematics, Social Sciences
- **Reading Stage**: Abstract Read, Introduction Done, Methodology Done, Results Analyzed, Fully Read, Notes Completed
- **Citation Count** (number)
- **Impact Score**: High Impact, Medium Impact, Low Impact, Unknown
- **Date Added** (date field)

### 3. View Paper Library

- ✅ Display papers in a Netflix-style card grid layout
- ✅ Responsive design for mobile and desktop
- ✅ Pagination (10 papers per page)
- ✅ Client-side search by paper title or author name

### 4. Advanced Filtering System

Filter papers with multiple options:

- **Reading Stage**: Multiple options can be selected
- **Research Domain**: Multiple options can be selected
- **Impact Score**: Multiple options can be selected
- **Date Added**: This Week, This Month, Last 3 Months, All time

### 5. Edit and Delete Papers

- ✅ View paper details by clicking on any paper card
- ✅ Edit any field in the paper details
- ✅ Update and save changes
- ✅ Delete papers with confirmation dialog

### 6. Reading Analytics Dashboard

Comprehensive analytics visualizations:

- **Funnel Chart**: Shows paper count at each Reading Stage
- **Scatter Plot**: Citation Count on x-axis, papers grouped by Impact Score
- **Stacked Bar Chart**: Papers by domain and reading stage
- **Summary Statistics**:
  - Papers by reading stage
  - Average citations per domain
  - Completion rate (Fully Read / Total)

### 7. Additional Features

- ✅ Light/Dark theme toggle
- ✅ Responsive design
- ✅ Error handling and loading states
- ✅ Server-side pagination
- ✅ RESTful API with versioning (`/api/v1/`)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd quickreply-assignment
   ```
2. **Install server dependencies**

   ```bash
   cd server
   npm install
   ```
3. **Install client dependencies**

   ```bash
   cd ../client
   npm install
   ```
4. **Configure environment variables**

   Create a `.env` file in the `server` directory:

   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRE=30d
   NODE_ENV=development
   ```

   Create a `.env` file in the `client` directory:

   ```env
   VITE_API_URL=http://localhost:5000
   ```
5. **Start the development server**

   In the `server` directory:

   ```bash
   npm run dev
   ```

   In the `client` directory (new terminal):

   ```bash
   npm run dev
   ```
6. **Access the application**

   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## Project Structure

```
quickreply-assignment/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── lib/           # API client and utilities
│   │   ├── types/         # TypeScript type definitions
│   │   └── helpers/       # Helper functions and constants
│   └── package.json
│
├── server/                # Express backend application
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── models/        # MongoDB models
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Express middleware
│   │   ├── types/         # TypeScript type definitions
│   │   └── helpers/       # Helper functions and constants
│   └── package.json
│
└── README.md
```

## API Documentation

The backend API follows RESTful conventions and is versioned under `/api/v1/`.

### Endpoints

- **Authentication**: `/api/v1/auth/signup`, `/api/v1/auth/signin`, `/api/v1/auth/me`
- **Papers**: `/api/v1/papers` (GET, POST), `/api/v1/papers/:id` (GET, PUT, DELETE)
- **Analytics**: `/api/v1/analytics` (GET)

A Postman collection is available at `server/postman_collection.json` for API testing.

## License

ISC
