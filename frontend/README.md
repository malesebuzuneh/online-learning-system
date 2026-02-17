# Online Learning System - Next.js Frontend

## Setup Instructions

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Environment Configuration
Create `.env.local` file (already created):
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 3. Start Development Server
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Features

### Student Dashboard
- View available courses
- Enroll in courses
- View enrolled courses
- Access lessons
- Submit assignments
- Take quizzes
- View results

### Instructor Dashboard
- Create courses
- Add lessons to courses
- Create assignments
- Create quizzes
- Grade submissions

### Admin Dashboard
- Manage users (view, update, delete)
- Create courses and assign instructors
- System oversight

## Pages

- `/` - Home page
- `/login` - Login page
- `/register` - Registration page
- `/student` - Student dashboard
- `/instructor` - Instructor dashboard
- `/admin` - Admin dashboard

## Build for Production

```bash
npm run build
npm start
```
