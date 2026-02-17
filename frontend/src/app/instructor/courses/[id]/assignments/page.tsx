'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { createAssignment, updateAssignment, deleteAssignment } from '@/services/api';
import api from '@/lib/api';

export default function ManageAssignments() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;
  const [course, setCourse] = useState<any>(null);
  const [assignments, setAssignments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState<any>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCourse();
  }, [courseId]);

  const fetchCourse = async () => {
    try {
      const response = await api.get(`/instructor/courses`);
      const foundCourse = response.data.find((c: any) => c.id === parseInt(courseId));
      setCourse(foundCourse);
      setAssignments(foundCourse?.assignments || []);
    } catch (error) {
      console.error('Failed to fetch course');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingAssignment) {
        await updateAssignment(editingAssignment.id, {
          title,
          description,
          deadline,
        });
        alert('Assignment updated successfully!');
      } else {
        await createAssignment({
          course_id: parseInt(courseId),
          title,
          description,
          deadline,
        });
        alert('Assignment created successfully!');
      }
      resetForm();
      fetchCourse();
    } catch (error) {
      alert(editingAssignment ? 'Failed to update assignment' : 'Failed to create assignment');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (assignment: any) => {
    setEditingAssignment(assignment);
    setTitle(assignment.title);
    setDescription(assignment.description);
    // Convert deadline to datetime-local format
    const date = new Date(assignment.deadline);
    const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    setDeadline(localDate.toISOString().slice(0, 16));
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this assignment?')) {
      try {
        await deleteAssignment(id);
        alert('Assignment deleted successfully!');
        fetchCourse();
      } catch (error) {
        alert('Failed to delete assignment');
      }
    }
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setDeadline('');
    setShowForm(false);
    setEditingAssignment(null);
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
                Manage Assignments: {course?.title}
              </h1>
            </div>

            <div className="mb-6">
              <button
                onClick={() => {
                  resetForm();
                  setShowForm(!showForm);
                }}
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
              >
                {showForm ? 'Cancel' : 'Create New Assignment'}
              </button>
            </div>

            {showForm && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <h2 className="text-2xl font-bold mb-4">
                  {editingAssignment ? 'Edit Assignment' : 'Create New Assignment'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Assignment Title *</label>
                    <input
                      type="text"
                      placeholder="e.g., Week 1 Programming Exercise"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Description *</label>
                    <textarea
                      placeholder="Describe the assignment requirements..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={6}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Deadline *</label>
                    <input
                      type="datetime-local"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition disabled:bg-gray-400"
                  >
                    {loading ? (editingAssignment ? 'Updating...' : 'Creating...') : (editingAssignment ? 'Update Assignment' : 'Create Assignment')}
                  </button>
                  {editingAssignment && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="ml-2 bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600 transition"
                    >
                      Cancel Edit
                    </button>
                  )}
                </form>
              </div>
            )}

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">Course Assignments</h2>
              {assignments.length === 0 ? (
                <p className="text-gray-500">No assignments yet. Create your first assignment above!</p>
              ) : (
                <div className="space-y-4">
                  {assignments.map((assignment: any) => (
                    <div key={assignment.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-800">{assignment.title}</h3>
                          <p className="text-gray-600 mt-2 whitespace-pre-wrap">{assignment.description}</p>
                          <p className="text-sm text-red-600 mt-2">
                            📅 Deadline: {new Date(assignment.deadline).toLocaleString()}
                          </p>
                          <p className="text-sm text-gray-500 mt-1">
                            📝 {assignment.submissions?.length || 0} submission(s)
                          </p>
                        </div>
                        <div className="flex space-x-2 ml-4">
                          <button
                            onClick={() => handleEdit(assignment)}
                            className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition text-sm"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(assignment.id)}
                            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition text-sm"
                          >
                            Delete
                          </button>
                        </div>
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
