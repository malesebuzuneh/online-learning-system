<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminController extends Controller
{
    public function getUsers()
    {
        $users = User::all();
        return response()->json($users);
    }

    public function createCourse(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'instructor_id' => 'required|exists:users,id',
        ]);

        $course = Course::create($validated);

        return response()->json($course, 201);
    }

    public function updateUser(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $id,
            'role' => 'sometimes|in:admin,instructor,student',
        ]);

        $user->update($validated);

        return response()->json($user);
    }

    public function deleteUser($id)
    {
        $user = User::findOrFail($id);
        $user->delete();

        return response()->json(['message' => 'User deleted successfully']);
    }

    public function createInstructor(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => 'instructor',
            'approved' => true, // Instructors created by admin are auto-approved
        ]);

        return response()->json([
            'message' => 'Instructor created successfully',
            'user' => $user
        ], 201);
    }

    public function approveUser($id)
    {
        $user = User::findOrFail($id);
        
        $user->update(['approved' => true]);

        return response()->json([
            'message' => 'User approved successfully',
            'user' => $user
        ]);
    }

    public function getPendingUsers()
    {
        $users = User::where('approved', false)->get();
        return response()->json($users);
    }

    public function getCourses()
    {
        $courses = Course::with(['instructor', 'enrollments', 'lessons', 'assignments', 'quizzes'])->get();
        return response()->json($courses);
    }
}
