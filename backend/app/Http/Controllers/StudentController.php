<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Enrollment;
use App\Models\Submission;
use App\Models\Quiz;
use App\Models\Result;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class StudentController extends Controller
{
    public function getCourses()
    {
        $courses = Course::with('instructor')->get();
        return response()->json($courses);
    }

    public function enroll(Request $request)
    {
        $validated = $request->validate([
            'course_id' => 'required|exists:courses,id',
        ]);

        $enrollment = Enrollment::firstOrCreate([
            'user_id' => $request->user()->id,
            'course_id' => $validated['course_id'],
        ]);

        return response()->json($enrollment, 201);
    }

    public function getLessons($courseId)
    {
        $course = Course::with('lessons')->findOrFail($courseId);
        return response()->json($course->lessons);
    }

    public function submitAssignment(Request $request)
    {
        $validated = $request->validate([
            'assignment_id' => 'required|exists:assignments,id',
            'file' => 'required|file|max:10240',
        ]);

        $path = $request->file('file')->store('submissions', 'public');

        $submission = Submission::create([
            'assignment_id' => $validated['assignment_id'],
            'student_id' => $request->user()->id,
            'file_path' => $path,
        ]);

        return response()->json($submission, 201);
    }

    public function attemptQuiz(Request $request)
    {
        $validated = $request->validate([
            'quiz_id' => 'required|exists:quizzes,id',
            'answers' => 'required|array',
        ]);

        $quiz = Quiz::with('questions')->findOrFail($validated['quiz_id']);
        $score = 0;
        $totalQuestions = $quiz->questions->count();

        foreach ($quiz->questions as $question) {
            $userAnswer = $validated['answers'][$question->id] ?? null;
            if ($userAnswer === $question->correct_answer) {
                $score++;
            }
        }

        $percentage = ($score / $totalQuestions) * 100;

        $result = Result::create([
            'quiz_id' => $validated['quiz_id'],
            'student_id' => $request->user()->id,
            'score' => $percentage,
        ]);

        return response()->json($result);
    }

    public function getResults(Request $request)
    {
        $results = Result::where('student_id', $request->user()->id)
            ->with('quiz')
            ->get();

        $submissions = Submission::where('student_id', $request->user()->id)
            ->with('assignment')
            ->get();

        return response()->json([
            'quiz_results' => $results,
            'assignment_submissions' => $submissions,
        ]);
    }

    public function getEnrolledCourses(Request $request)
    {
        $enrollments = Enrollment::where('user_id', $request->user()->id)
            ->with([
                'course.instructor',
                'course.lessons',
                'course.assignments.submissions' => function($query) use ($request) {
                    $query->where('student_id', $request->user()->id);
                },
                'course.quizzes'
            ])
            ->get();

        return response()->json($enrollments->pluck('course'));
    }
}
