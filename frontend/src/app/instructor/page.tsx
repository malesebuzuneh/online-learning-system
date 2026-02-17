'use client';

import { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { getInstructorCourses, createCourse, updateCourse, deleteCourse } from '@/services/api';

export default function InstructorDashboard() {
  const [courses, setCourses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState<any>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const data = await getInstructorCourses();
      setCourses(data);
    } catch (error) {
      console.error('Failed to fetch courses');
    }
  };

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingCourse) {
        await updateCourse(editingCourse.id, { title, description });
        alert('Course updated successfully!');
      } else {
        await createCourse({ title, description });
        alert('Course created successfully!');
      }
      resetForm();
      fetchCourses();
    } catch (error) {
      alert(editingCourse ? 'Failed to update course' : 'Failed to create course');
    }
  };

  const handleEdit = (course: any) => {
    setEditingCourse(course);
    setTitle(course.title);
    setDescription(course.description);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this course? This will also delete all lessons, assignments, and quizzes.')) {
      try {
        await deleteCourse(id);
        alert('Course deleted successfully!');
        fetchCourses();
      } catch (error) {
        alert('Failed to delete course');
      }
    }
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setShowForm(false);
    setEditingCourse(null);
  };

  return (
    <ProtectedRoute allowedRoles={['instructor']}>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Instructor Dashboard</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-gray-500 text-sm">My Courses</h3>
                <p className="text-3xl font-bold text-blue-600">{courses.length}</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-gray-500 text-sm">Total Lessons</h3>
                <p className="text-3xl font-bold text-green-600">
                  {courses.reduce((acc: number, c: any) => acc + (c.lessons?.length || 0), 0)}
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-gray-500 text-sm">Total Assignments</h3>
                <p className="text-3xl font-bold text-purple-600">
                  {courses.reduce((acc: number, c: any) => acc + (c.assignments?.length || 0), 0)}
                </p>
              </div>
            </div>

            <div className="mb-6">
              <button
                onClick={() => {
                  resetForm();
                  setShowForm(!showForm);
                }}
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
              >
                {showForm ? 'Cancel' : 'Create New Course'}
              </button>
            </div>

            {showForm && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <h2 className="text-2xl font-bold mb-4">
                  {editingCourse ? 'Edit Course' : 'Create New Course'}
                </h2>
                <form onSubmit={handleCreateCourse} className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Course Title</label>
                    <input
                      type="text"
                      placeholder="Enter course title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Description</label>
                    <textarea
                      placeholder="Enter course description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={4}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
                  >
                    {editingCourse ? 'Update Course' : 'Create Course'}
                  </button>
                  {editingCourse && (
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
              <h2 className="text-2xl font-bold mb-4">My Courses</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {courses.map((course: any) => (
                  <div key={course.id} className="border border-gray-200 rounded-lg p-4">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h3>
                    <p className="text-gray-600 mb-4">{course.description}</p>
                    <div className="flex space-x-4 text-sm text-gray-500 mb-4">
                      <span>📚 {course.lessons?.length || 0} Lessons</span>
                      <span>📝 {course.assignments?.length || 0} Assignments</span>
                      <span>❓ {course.quizzes?.length || 0} Quizzes</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleEdit(course)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition text-sm"
                      >
                        Edit Course
                      </button>
                      <button
                        onClick={() => handleDelete(course.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition text-sm"
                      >
                        Delete Course
                      </button>
                      <a
                        href={`/instructor/courses/${course.id}/lessons`}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition text-sm"
                      >
                        Manage Lessons
                      </a>
                      <a
                        href={`/instructor/courses/${course.id}/assignments`}
                        className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition text-sm"
                      >
                        Manage Assignments
                      </a>
                      <a
                        href={`/instructor/courses/${course.id}/quizzes`}
                        className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 transition text-sm"
                      >
                        Manage Quizzes
                      </a>
                      <a
                        href={`/instructor/courses/${course.id}/submissions`}
                        className="bg-orange-600 text-white px-3 py-1 rounded hover:bg-orange-700 transition text-sm"
                      >
                        View Submissions
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
