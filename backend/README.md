# Online Learning System - Laravel Backend

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
composer install
```

### 2. Environment Configuration
```bash
copy .env.example .env
php artisan key:generate
```

### 3. Database Configuration
Update `.env` file with your database credentials:
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=online_learning
DB_USERNAME=root
DB_PASSWORD=
```

### 4. Run Migrations
```bash
php artisan migrate
```

### 5. Create Storage Link
```bash
php artisan storage:link
```

### 6. Start Development Server
```bash
php artisan serve
```

The API will be available at `http://localhost:8000`

## API Endpoints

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

## Database Models

- **User**: id, name, email, password, role (admin/instructor/student)
- **Course**: id, title, description, instructor_id
- **Lesson**: id, course_id, title, content, video_url
- **Enrollment**: id, user_id, course_id
- **Assignment**: id, course_id, title, description, deadline
- **Submission**: id, assignment_id, student_id, file_path, grade
- **Quiz**: id, course_id, title
- **Question**: id, quiz_id, question_text, options, correct_answer
- **Result**: id, quiz_id, student_id, score

## Testing

Run tests with:
```bash
php artisan test
```
