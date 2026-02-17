'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { createQuiz, deleteQuiz } from '@/services/api';
import api from '@/lib/api';

interface Question {
  question_text: string;
  options: string[];
  correct_answer: string;
}

export default function ManageQuizzes() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;
  const [course, setCourse] = useState<any>(null);
  const [quizzes, setQuizzes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState<Question[]>([
    { question_text: '', options: ['', '', '', ''], correct_answer: '' }
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCourse();
  }, [courseId]);

  const fetchCourse = async () => {
    try {
      const response = await api.get(`/instructor/courses`);
      const foundCourse = response.data.find((c: any) => c.id === parseInt(courseId));
      setCourse(foundCourse);
      setQuizzes(foundCourse?.quizzes || []);
    } catch (error) {
      console.error('Failed to fetch course');
    }
  };

  const addQuestion = () => {
    setQuestions([...questions, { question_text: '', options: ['', '', '', ''], correct_answer: '' }]);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const updateQuestion = (index: number, field: keyof Question, value: any) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], [field]: value };
    setQuestions(updated);
  };

  const updateOption = (qIndex: number, oIndex: number, value: string) => {
    const updated = [...questions];
    updated[qIndex].options[oIndex] = value;
    setQuestions(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createQuiz({
        course_id: parseInt(courseId),
        title,
        questions: questions.map(q => ({
          question_text: q.question_text,
          options: JSON.stringify(q.options),
          correct_answer: q.correct_answer
        }))
      });
      alert('Quiz created successfully!');
      setTitle('');
      setQuestions([{ question_text: '', options: ['', '', '', ''], correct_answer: '' }]);
      setShowForm(false);
      fetchCourse();
    } catch (error) {
      alert('Failed to create quiz');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this quiz? This will also delete all questions.')) {
      try {
        await deleteQuiz(id);
        alert('Quiz deleted successfully!');
        fetchCourse();
      } catch (error) {
        alert('Failed to delete quiz');
      }
    }
  };

  return (
    <ProtectedRoute allowedRoles={['instructor']}>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-8">
            <div className="mb-6">
              <button
                onClick={() => router.back()}
                className="text-blue-600 hover:text-blue-800 mb-4"
              >
                ← Back to Courses
              </button>
              <h1 className="text-3xl font-bold text-gray-800">
                Manage Quizzes: {course?.title}
              </h1>
            </div>

            <div className="mb-6">
              <button
                onClick={() => setShowForm(!showForm)}
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
              >
                {showForm ? 'Cancel' : 'Create New Quiz'}
              </button>
            </div>

            {showForm && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <h2 className="text-2xl font-bold mb-4">Create New Quiz</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Quiz Title *</label>
                    <input
                      type="text"
                      placeholder="e.g., Week 1 Quiz"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-bold">Questions</h3>
                      <button
                        type="button"
                        onClick={addQuestion}
                        className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 text-sm"
                      >
                        + Add Question
                      </button>
                    </div>

                    {questions.map((question, qIndex) => (
                      <div key={qIndex} className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-bold text-gray-700">Question {qIndex + 1}</h4>
                          {questions.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeQuestion(qIndex)}
                              className="text-red-600 hover:text-red-800 text-sm"
                            >
                              Remove
                            </button>
                          )}
                        </div>

                        <div className="space-y-3">
                          <div>
                            <label className="block text-gray-700 text-sm mb-1">Question Text *</label>
                            <input
                              type="text"
                              placeholder="Enter your question"
                              value={question.question_text}
                              onChange={(e) => updateQuestion(qIndex, 'question_text', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                              required
                            />
                          </div>

                          <div>
                            <label className="block text-gray-700 text-sm mb-1">Options *</label>
                            {question.options.map((option, oIndex) => (
                              <input
                                key={oIndex}
                                type="text"
                                placeholder={`Option ${oIndex + 1}`}
                                value={option}
                                onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
                                required
                              />
                            ))}
                          </div>

                          <div>
                            <label className="block text-gray-700 text-sm mb-1">Correct Answer *</label>
                            <select
                              value={question.correct_answer}
                              onChange={(e) => updateQuestion(qIndex, 'correct_answer', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                              required
                            >
                              <option value="">Select correct answer</option>
                              {question.options.map((option, oIndex) => (
                                <option key={oIndex} value={option}>
                                  {option || `Option ${oIndex + 1}`}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition disabled:bg-gray-400"
                  >
                    {loading ? 'Creating...' : 'Create Quiz'}
                  </button>
                </form>
              </div>
            )}

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">Course Quizzes</h2>
              {quizzes.length === 0 ? (
                <p className="text-gray-500">No quizzes yet. Create your first quiz above!</p>
              ) : (
                <div className="space-y-4">
                  {quizzes.map((quiz: any) => (
                    <div key={quiz.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-800">{quiz.title}</h3>
                          <p className="text-sm text-gray-600 mt-2">
                            📝 {quiz.questions?.length || 0} Questions
                          </p>
                        </div>
                        <button
                          onClick={() => handleDelete(quiz.id)}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
