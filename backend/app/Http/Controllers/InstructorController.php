<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Lesson;
use App\Models\Assignment;
use App\Models\Quiz;
use App\Models\Question;
use App\Models\Submission;
use Illuminate\Http\Request;

class InstructorController extends Controller
{
    public function createCourse(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
        ]);

        $course = Course::create([
            'title' => $validated['title'],
            'description' => $validated['description'],
            'instructor_id' => $request->user()->id,
        ]);

        return response()->json($course, 201);
    }

    public function createLesson(Request $request)
    {
        $validated = $request->validate([
            'course_id' => 'required|exists:courses,id',
            'title' => 'required|string|max:255',
            'content' => 'nullable|string',
            'video_url' => 'nullable|url',
        ]);

        $course = Course::findOrFail($validated['course_id']);

        if ($course->instructor_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $lesson = Lesson::create($validated);

        return response()->json($lesson, 201);
    }

    public function createAssignment(Request $request)
    {
        $validated = $request->validate([
            'course_id' => 'required|exists:courses,id',
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'deadline' => 'required|date',
        ]);

        $course = Course::findOrFail($validated['course_id']);

        if ($course->instructor_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $assignment = Assignment::create($validated);

        return response()->json($assignment, 201);
    }

    public function createQuiz(Request $request)
    {
        $validated = $request->validate([
            'course_id' => 'required|exists:courses,id',
            'title' => 'required|string|max:255',
            'questions' => 'required|array',
            'questions.*.question_text' => 'required|string',
            'questions.*.options' => 'required|array',
            'questions.*.correct_answer' => 'required|string',
        ]);

        $course = Course::findOrFail($validated['course_id']);

        if ($course->instructor_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $quiz = Quiz::create([
            'course_id' => $validated['course_id'],
            'title' => $validated['title'],
        ]);

        foreach ($validated['questions'] as $questionData) {
            Question::create([
                'quiz_id' => $quiz->id,
                'question_text' => $questionData['question_text'],
                'options' => $questionData['options'],
                'correct_answer' => $questionData['correct_answer'],
            ]);
        }

        return response()->json($quiz->load('questions'), 201);
    }

    public function gradeSubmission(Request $request, $id)
    {
        $validated = $request->validate([
            'grade' => 'required|integer|min:0|max:100',
        ]);

        $submission = Submission::findOrFail($id);
        $course = $submission->assignment->course;

        if ($course->instructor_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $submission->update(['grade' => $validated['grade']]);

        return response()->json($submission);
    }

    public function getMyCourses(Request $request)
    {
        $courses = Course::where('instructor_id', $request->user()->id)
            ->with([
                'lessons', 
                'assignments.submissions.student', 
                'quizzes.questions'
            ])
            ->get();

        return response()->json($courses);
    }

    public function updateCourse(Request $request, $id)
    {
        $course = Course::findOrFail($id);

        if ($course->instructor_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'sometimes|string',
        ]);

        $course->update($validated);

        return response()->json($course);
    }

    public function deleteCourse($id, Request $request)
    {
        $course = Course::findOrFail($id);

        if ($course->instructor_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $course->delete();

        return response()->json(['message' => 'Course deleted successfully']);
    }

    public function updateLesson(Request $request, $id)
    {
        $lesson = Lesson::findOrFail($id);
        $course = $lesson->course;

        if ($course->instructor_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'content' => 'nullable|string',
            'video_url' => 'nullable|url',
        ]);

        $lesson->update($validated);

        return response()->json($lesson);
    }

    public function deleteLesson($id, Request $request)
    {
        $lesson = Lesson::findOrFail($id);
        $course = $lesson->course;

        if ($course->instructor_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $lesson->delete();

        return response()->json(['message' => 'Lesson deleted successfully']);
    }

    public function updateAssignment(Request $request, $id)
    {
        $assignment = Assignment::findOrFail($id);
        $course = $assignment->course;

        if ($course->instructor_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'sometimes|string',
            'deadline' => 'sometimes|date',
        ]);

        $assignment->update($validated);

        return response()->json($assignment);
    }

    public function deleteAssignment($id, Request $request)
    {
        $assignment = Assignment::findOrFail($id);
        $course = $assignment->course;

        if ($course->instructor_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $assignment->delete();

        return response()->json(['message' => 'Assignment deleted successfully']);
    }

    public function updateQuiz(Request $request, $id)
    {
        $quiz = Quiz::findOrFail($id);
        $course = $quiz->course;

        if ($course->instructor_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
        ]);

        $quiz->update($validated);

        return response()->json($quiz);
    }

    public function deleteQuiz($id, Request $request)
    {
        $quiz = Quiz::findOrFail($id);
        $course = $quiz->course;

        if ($course->instructor_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $quiz->delete();

        return response()->json(['message' => 'Quiz deleted successfully']);
    }
}
