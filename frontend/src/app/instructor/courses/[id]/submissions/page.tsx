'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { gradeSubmission } from '@/services/api';
import api from '@/lib/api';

export default function ViewSubmissions() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;
  const [course, setCourse] = useState<any>(null);
  const [submissions, setSubmissions] = useState([]);
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);
  const [grade, setGrade] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSubmissions();
  }, [courseId]);

  const fetchSubmissions = async () => {
    try {
      const response = await api.get(`/instructor/courses`);
      const foundCourse = response.data.find((c: any) => c.id === parseInt(courseId));
      setCourse(foundCourse);
      
      // Get all submissions for this course's assignments
      const allSubmissions: any[] = [];
      if (foundCourse?.assignments) {
        for (const assignment of foundCourse.assignments) {
          if (assignment.submissions) {
            assignment.submissions.forEach((sub: any) => {
              allSubmissions.push({
                ...sub,
                assignment_title: assignment.title,
                assignment_id: assignment.id
              });
            });
          }
        }
      }
      setSubmissions(allSubmissions);
    } catch (error) {
      console.error('Failed to fetch submissions');
    }
  };

  const handleGrade = async (submissionId: number) => {
    if (!grade || isNaN(parseFloat(grade))) {
      alert('Please enter a valid grade');
      return;
    }
    
    setLoading(true);
    try {
      await gradeSubmission(submissionId, parseFloat(grade));
      alert('Submission graded successfully!');
      setGrade('');
      setSelectedSubmission(null);
      fetchSubmissions();
    } catch (error) {
      alert('Failed to grade submission');
    } finally {
      setLoading(false);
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
                Student Submissions: {course?.title}
              </h1>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">All Submissions</h2>
              {submissions.length === 0 ? (
                <p className="text-gray-500">No submissions yet.</p>
              ) : (
                <div className="space-y-4">
                  {submissions.map((submission: any) => (
                    <div key={submission.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-800">
                            {submission.assignment_title}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            Student: {submission.student?.name || 'Unknown'}
                          </p>
                          <p className="text-sm text-gray-600">
                            Email: {submission.student?.email || 'N/A'}
                          </p>
                          <p className="text-sm text-gray-600 mt-2">
                            📎 File: {submission.file_path}
                          </p>
                          <p className="text-sm text-gray-500">
                            Submitted: {new Date(submission.created_at).toLocaleString()}
                          </p>
                          {submission.grade !== null && (
                            <p className="text-sm font-bold text-green-600 mt-2">
                              Grade: {submission.grade}/100
                            </p>
                          )}
                        </div>
                        <div>
                          {submission.grade === null ? (
                            <button
                              onClick={() => setSelectedSubmission(submission)}
                              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition text-sm"
                            >
                              Grade
                            </button>
                          ) : (
                            <span className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm">
                              Graded
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {selectedSubmission && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
                  <h3 className="text-xl font-bold mb-4">Grade Submission</h3>
                  <div className="mb-4">
                    <p className="text-sm text-gray-600">
                      <strong>Assignment:</strong> {selectedSubmission.assignment_title}
                    </p>
                    <p className="text-sm text-gray-600">
                      <strong>Student:</strong> {selectedSubmission.student?.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      <strong>File:</strong> {selectedSubmission.file_path}
                    </p>
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Grade (0-100) *</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      placeholder="Enter grade"
                      value={grade}
                      onChange={(e) => setGrade(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleGrade(selectedSubmission.id)}
                      disabled={loading}
                      className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition disabled:bg-gray-400"
                    >
                      {loading ? 'Grading...' : 'Submit Grade'}
                    </button>
                    <button
                      onClick={() => {
                        setSelectedSubmission(null);
                        setGrade('');
                      }}
                      className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
