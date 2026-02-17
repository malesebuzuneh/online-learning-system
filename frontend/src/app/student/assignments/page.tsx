'use client';

import { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import AssignmentUploader from '@/components/AssignmentUploader';
import { getEnrolledCourses } from '@/services/api';

export default function StudentAssignments() {
  const [courses, setCourses] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const data = await getEnrolledCourses();
      setCourses(data);
    } catch (error) {
      console.error('Failed to fetch assignments');
    }
  };

  const allAssignments = courses.flatMap((course: any) =>
    (course.assignments || []).map((assignment: any) => ({
      ...assignment,
      course_title: course.title,
      course_id: course.id
    }))
  );

  const isOverdue = (deadline: string) => {
    return new Date(deadline) < new Date();
  };

  const getSubmissionStatus = (assignment: any) => {
    if (assignment.submissions && assignment.submissions.length > 0) {
      const submission = assignment.submissions[0];
      if (submission.grade !== null) {
        return { status: 'graded', grade: submission.grade };
      }
      return { status: 'submitted' };
    }
    if (isOverdue(assignment.deadline)) {
      return { status: 'overdue' };
    }
    return { status: 'pending' };
  };

  return (
    <ProtectedRoute allowedRoles={['student']}>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">My Assignments</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-gray-500 text-sm">Total Assignments</h3>
                <p className="text-3xl font-bold text-blue-600">{allAssignments.length}</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-gray-500 text-sm">Pending</h3>
                <p className="text-3xl font-bold text-orange-600">
                  {allAssignments.filter((a: any) => getSubmissionStatus(a).status === 'pending').length}
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-gray-500 text-sm">Completed</h3>
                <p className="text-3xl font-bold text-green-600">
                  {allAssignments.filter((a: any) => getSubmissionStatus(a).status === 'graded').length}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">All Assignments</h2>
              {allAssignments.length === 0 ? (
                <p className="text-gray-500">No assignments yet. Enroll in courses to see assignments.</p>
              ) : (
                <div className="space-y-4">
                  {allAssignments.map((assignment: any) => {
                    const status = getSubmissionStatus(assignment);
                    return (
                      <div key={assignment.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-gray-800">{assignment.title}</h3>
                            <p className="text-sm text-gray-600">Course: {assignment.course_title}</p>
                          </div>
                          <div>
                            {status.status === 'graded' && (
                              <span className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm font-bold">
                                Grade: {status.grade}/100
                              </span>
                            )}
                            {status.status === 'submitted' && (
                              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm">
                                Submitted
                              </span>
                            )}
                            {status.status === 'overdue' && (
                              <span className="bg-red-100 text-red-800 px-3 py-1 rounded text-sm">
                                Overdue
                              </span>
                            )}
                            {status.status === 'pending' && (
                              <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded text-sm">
                                Pending
                              </span>
                            )}
                          </div>
                        </div>
                        <p className="text-gray-600 mb-3">{assignment.description}</p>
                        <div className="flex justify-between items-center">
                          <p className={`text-sm ${isOverdue(assignment.deadline) ? 'text-red-600 font-bold' : 'text-gray-600'}`}>
                            📅 Deadline: {new Date(assignment.deadline).toLocaleString()}
                          </p>
                          {status.status === 'pending' && (
                            <button
                              onClick={() => setSelectedAssignment(assignment)}
                              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition text-sm"
                            >
                              Submit Assignment
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {selectedAssignment && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
                  <h3 className="text-xl font-bold mb-4">Submit Assignment</h3>
                  <p className="text-gray-600 mb-4">
                    <strong>{selectedAssignment.title}</strong>
                  </p>
                  <AssignmentUploader assignmentId={selectedAssignment.id} />
                  <button
                    onClick={() => {
                      setSelectedAssignment(null);
                      fetchAssignments();
                    }}
                    className="w-full mt-4 bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 transition"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
