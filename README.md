# Online Learning System

A full-stack online learning platform with role-based access control, built with Laravel (backend) and Next.js (frontend).

## 🚀 Features

### Three User Roles

#### 👨‍💼 Administrator
- Manage users (CRUD operations)
- Assign roles and permissions
- Create courses and assign instructors
- Oversee system activity
- View analytics and reports

#### 👨‍🏫 Instructor
- Create and manage courses
- Upload lessons (videos, documents, text)
- Create assignments with deadlines
- Create quizzes with multiple-choice questions
- Grade student submissions
- Provide feedback

#### 👨‍🎓 Student
- Register and login
- Browse and enroll in courses
- Access course lessons and materials
- Submit assignments
- Take quizzes
- Track progress and view grades
- View instructor feedback

## 🛠️ Technology Stack

### Backend
- **Framework**: Laravel 12
- **Database**: MySQL
- **Authentication**: Laravel Sanctum (Token-based API authentication)
- **Storage**: Laravel File Storage
- **Testing**: PHPUnit

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **HTTP Client**: Axios
- **State Management**: React Context API
- **Routing**: Protected routes with middleware

## 📁 Project Structure

```
├── backend/                 # Laravel API
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   └── Middleware/
│   │   └── Models/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── routes/
│   │   └── api.php
│   └── tests/
│
└── frontend/               # Next.js Application
    ├── src/
    │   ├── app/           # App Router pages
    │   ├── components/    # Reusable components
    │   ├── context/       # Auth context
    │   ├── lib/          # API configuration
    │   └── services/     # API service functions
    └── public/

```

## 🚀 Quick Start

### Prerequisites
- PHP 8.2+
- Composer
- MySQL
- Node.js 18+
- npm or yarn

### Backend Setup (Laravel)

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
composer install
```

3. **Configure environment**
```bash
copy .env.example .env
php artisan key:generate
```

4. **Update database credentials in `.env`**
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=online_learning
DB_USERNAME=root
DB_PASSWORD=
```

5. **Run migrations and seed database**
```bash
php artisan migrate
php artisan db:seed
```

6. **Create storage link**
```bash
php artisan storage:link
```

7. **Start development server**
```bash
php artisan serve
```

Backend API will be available at `http://localhost:8000`

### Frontend Setup (Next.js)

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment** (already created)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

4. **Start development server**
```bash
npm run dev
```

Frontend will be available at `http://localhost:3000`

## 🔑 Default Credentials (after seeding)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | password |
| Instructor | instructor@example.com | password |
| Student | student@example.com | password |

## 📡 API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user
- `POST /api/logout` - Logout user (requires auth)

### Admin Routes (requires admin role)
- `GET /api/admin/users` - List all users
- `POST /api/admin/courses` - Create course and assign instructor
- `PUT /api/admin/users/{id}` - Update user
- `DELETE /api/admin/users/{id}` - Delete user

### Instructor Routes (requires instructor role)
- `POST /api/instructor/courses` - Create course
- `GET /api/instructor/courses` - Get instructor's courses
- `POST /api/instructor/lessons` - Add lesson to course
- `POST /api/instructor/assignments` - Create assignment
- `POST /api/instructor/quizzes` - Create quiz with questions
- `POST /api/instructor/grade/{id}` - Grade submission

### Student Routes (requires student role)
- `GET /api/student/courses` - View available courses
- `POST /api/student/enroll` - Enroll in course
- `GET /api/student/enrolled` - Get enrolled courses
- `GET /api/student/lessons/{course_id}` - Access course lessons
- `POST /api/student/submissions` - Submit assignment
- `POST /api/student/quiz/attempt` - Take quiz
- `GET /api/student/results` - View grades and quiz scores

## 🎨 Frontend Components

### Core Components
- **Navbar** - Role-based navigation with user info
- **Sidebar** - Dynamic menu based on user role
- **ProtectedRoute** - Route protection wrapper
- **CourseCard** - Display course information
- **LessonViewer** - Video/content viewer
- **AssignmentUploader** - File upload for assignments
- **QuizComponent** - Interactive quiz interface
- **FeedbackSection** - Display instructor feedback

### Pages
- `/` - Landing page
- `/login` - Login page
- `/register` - Registration page
- `/admin` - Admin dashboard
- `/instructor` - Instructor dashboard
- `/student` - Student dashboard
- `/student/courses` - Browse courses
- `/student/enrolled` - Enrolled courses
- `/student/results` - View results

## 🧪 Testing

### Backend Tests
```bash
cd backend
php artisan test
```

### Frontend Tests
```bash
cd frontend
npm run test
```

## 🚢 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions:
- Backend deployment on VPS or Heroku
- Frontend deployment on Vercel
- Database configuration
- SSL setup
- Performance optimization

## 📊 Database Schema

### Core Models
- **User**: id, name, email, password, role
- **Course**: id, title, description, instructor_id
- **Lesson**: id, course_id, title, content, video_url
- **Enrollment**: id, user_id, course_id
- **Assignment**: id, course_id, title, description, deadline
- **Submission**: id, assignment_id, student_id, file_path, grade
- **Quiz**: id, course_id, title
- **Question**: id, quiz_id, question_text, options, correct_answer
- **Result**: id, quiz_id, student_id, score

## 🔒 Security Features

- Token-based authentication (Laravel Sanctum)
- Role-based access control (RBAC)
- Protected API routes
- CORS configuration
- Password hashing
- CSRF protection
- Input validation
- SQL injection prevention

## 🎯 Future Enhancements

- [ ] Real-time notifications
- [ ] Video conferencing integration
- [ ] Discussion forums
- [ ] Certificate generation
- [ ] Payment integration
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Email notifications
- [ ] Multi-language support
- [ ] Dark mode

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues or questions:
- Create an issue in the repository
- Check the documentation
- Review the API endpoints
- Check application logs

## 👥 Authors

Built with ❤️ for online education

---

**Happy Learning! 🎓**
