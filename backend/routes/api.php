<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\InstructorController;
use App\Http\Controllers\StudentController;

// Auth routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);

    // Public authenticated routes (all roles can access)
    Route::get('/student/courses', [StudentController::class, 'getCourses']);

    // Admin routes
    Route::middleware('role:admin')->prefix('admin')->group(function () {
        Route::get('/users', [AdminController::class, 'getUsers']);
        Route::get('/users/pending', [AdminController::class, 'getPendingUsers']);
        Route::post('/users/instructor', [AdminController::class, 'createInstructor']);
        Route::post('/users/{id}/approve', [AdminController::class, 'approveUser']);
        Route::get('/courses', [AdminController::class, 'getCourses']);
        Route::post('/courses', [AdminController::class, 'createCourse']);
        Route::put('/users/{id}', [AdminController::class, 'updateUser']);
        Route::delete('/users/{id}', [AdminController::class, 'deleteUser']);
    });

    // Instructor routes
    Route::middleware('role:instructor')->prefix('instructor')->group(function () {
        Route::post('/courses', [InstructorController::class, 'createCourse']);
        Route::get('/courses', [InstructorController::class, 'getMyCourses']);
        Route::put('/courses/{id}', [InstructorController::class, 'updateCourse']);
        Route::delete('/courses/{id}', [InstructorController::class, 'deleteCourse']);
        
        Route::post('/lessons', [InstructorController::class, 'createLesson']);
        Route::put('/lessons/{id}', [InstructorController::class, 'updateLesson']);
        Route::delete('/lessons/{id}', [InstructorController::class, 'deleteLesson']);
        
        Route::post('/assignments', [InstructorController::class, 'createAssignment']);
        Route::put('/assignments/{id}', [InstructorController::class, 'updateAssignment']);
        Route::delete('/assignments/{id}', [InstructorController::class, 'deleteAssignment']);
        
        Route::post('/quizzes', [InstructorController::class, 'createQuiz']);
        Route::put('/quizzes/{id}', [InstructorController::class, 'updateQuiz']);
        Route::delete('/quizzes/{id}', [InstructorController::class, 'deleteQuiz']);
        
        Route::post('/grade/{id}', [InstructorController::class, 'gradeSubmission']);
    });

    // Student routes
    Route::middleware('role:student')->prefix('student')->group(function () {
        Route::post('/enroll', [StudentController::class, 'enroll']);
        Route::get('/enrolled', [StudentController::class, 'getEnrolledCourses']);
        Route::get('/lessons/{course_id}', [StudentController::class, 'getLessons']);
        Route::post('/submissions', [StudentController::class, 'submitAssignment']);
        Route::post('/quiz/attempt', [StudentController::class, 'attemptQuiz']);
        Route::get('/results', [StudentController::class, 'getResults']);
    });
});
