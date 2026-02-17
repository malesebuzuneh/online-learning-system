'use client';

import { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import CourseCard from '@/components/CourseCard';
import { getCourses, enrollInCourse, getEnrolledCourses } from '@/services/api';

export default function StudentDashboard() {
  const [courses, setCourses] = useState([]);
  const [enrolled, setEnrolled] = useState([]);
  const [authError, setAuthError] = useState(false);

  useEffect(() => {
    // Check if user is authenticated
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (!token) {
        setAuthError(true);
        console.error('No authentication token found. Please login.');
        return;
      }
    }
    fetchCourses();
    fetchEnrolled();
  }, []);

  const fetchCourses = async () => {
    try {
      const data = await getCourses();
      setCourses(data);
      setAuthError(false);
    } catch (error: any) {
      console.error('Failed to fetch courses:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        setAuthError(true);
      }
    }
  };

  const fetchEnrolled = async () => {
    try {
      const data = await getEnrolledCourses();
      setEnrolled(data);
      setAuthError(false);
    } catch (error: any) {
      console.error('Failed to fetch enrolled courses:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        setAuthError(true);
      }
    }
  };

  const handleEnroll = async (courseId: number) => {
    try {
      await enrollInCourse(courseId);
      alert('Enrolled successfully!');
      fetchEnrolled();
    } catch (error) {
      alert('Enrollment failed');
    }
  };

  return (
    <ProtectedRoute allowedRoles={['student']}>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Student Dashboard</h1>
            
            {authError && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
                <strong>Authentication Error:</strong> Please logout and login again.
                <button
                  onClick={() => {
                    localStorage.clear();
                    window.location.href = '/login';
                  }}
                  className="ml-4 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                >
                  Go to Login
                </button>
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-gray-500 text-sm">Enrolled Courses</h3>
                <p className="text-3xl font-bold text-blue-600">{enrolled.length}</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-gray-500 text-sm">Available Courses</h3>
                <p className="text-3xl font-bold text-green-600">{courses.length}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <a
                href="/student/assignments"
                className="bg-blue-600 text-white rounded-lg shadow-md p-6 hover:bg-blue-700 transition"
              >
                <h3 className="text-xl font-bold mb-2">📝 My Assignments</h3>
                <p className="text-blue-100">View and submit assignments</p>
              </a>
              <a
                href="/student/courses"
                className="bg-green-600 text-white rounded-lg shadow-md p-6 hover:bg-green-700 transition"
              >
                <h3 className="text-xl font-bold mb-2">🔍 Browse Courses</h3>
                <p className="text-green-100">Discover new courses</p>
              </a>
              <a
                href="/student/results"
                className="bg-purple-600 text-white rounded-lg shadow-md p-6 hover:bg-purple-700 transition"
              >
                <h3 className="text-xl font-bold mb-2">🎯 My Results</h3>
                <p className="text-purple-100">Check grades and scores</p>
              </a>
            </div>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">My Enrolled Courses</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {enrolled.map((item: any) => (
                  <CourseCard
                    key={item.id}
                    course={item.course}
                    onView={(id) => window.location.href = `/student/courses/${id}`}
                  />
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Available Courses</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course: any) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onEnroll={handleEnroll}
                    showEnroll={true}
                  />
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
