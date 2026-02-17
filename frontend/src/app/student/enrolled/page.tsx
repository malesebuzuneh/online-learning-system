'use client';

import { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import CourseCard from '@/components/CourseCard';
import { getEnrolledCourses } from '@/services/api';

export default function EnrolledCourses() {
  const [enrolled, setEnrolled] = useState([]);

  useEffect(() => {
    fetchEnrolled();
  }, []);

  const fetchEnrolled = async () => {
    try {
      const data = await getEnrolledCourses();
      setEnrolled(data);
    } catch (error) {
      console.error('Failed to fetch enrolled courses');
    }
  };

  return (
    <ProtectedRoute allowedRoles={['student']}>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">My Enrolled Courses</h1>
            
            {enrolled.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <p className="text-gray-600 mb-4">You haven't enrolled in any courses yet.</p>
                <a
                  href="/student/courses"
                  className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
                >
                  Browse Courses
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {enrolled.map((item: any) => (
                  <CourseCard
                    key={item.id}
                    course={item.course}
                    onView={(id) => window.location.href = `/student/courses/${id}`}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
