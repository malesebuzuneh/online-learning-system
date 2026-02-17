'use client';

import { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { getUsers, getAdminCourses } from '@/services/api';

export default function AdminReports() {
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersData, coursesData] = await Promise.all([
        getUsers(),
        getAdminCourses()
      ]);
      setUsers(usersData);
      setCourses(coursesData);
    } catch (error) {
      console.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    totalUsers: users.length,
    admins: users.filter((u: any) => u.role === 'admin').length,
    instructors: users.filter((u: any) => u.role === 'instructor').length,
    students: users.filter((u: any) => u.role === 'student').length,
    approvedUsers: users.filter((u: any) => u.approved).length,
    pendingUsers: users.filter((u: any) => !u.approved).length,
    totalCourses: courses.length,
    totalEnrollments: courses.reduce((acc: number, c: any) => acc + (c.enrollments?.length || 0), 0),
    totalLessons: courses.reduce((acc: number, c: any) => acc + (c.lessons?.length || 0), 0),
    totalAssignments: courses.reduce((acc: number, c: any) => acc + (c.assignments?.length || 0), 0),
    totalQuizzes: courses.reduce((acc: number, c: any) => acc + (c.quizzes?.length || 0), 0),
  };

  const approvalRate = stats.totalUsers > 0 
    ? ((stats.approvedUsers / stats.totalUsers) * 100).toFixed(1) 
    : 0;

  const avgEnrollmentsPerCourse = stats.totalCourses > 0
    ? (stats.totalEnrollments / stats.totalCourses).toFixed(1)
    : 0;

  const avgLessonsPerCourse = stats.totalCourses > 0
    ? (stats.totalLessons / stats.totalCourses).toFixed(1)
    : 0;

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={['admin']}>
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
          <div className="text-2xl text-gray-600">Loading reports...</div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-8">
            <div className="mb-6">
              <a href="/admin" className="text-blue-600 hover:underline">← Back to Dashboard</a>
            </div>

            <h1 className="text-3xl font-bold text-gray-800 mb-2">System Reports & Analytics</h1>
            <p className="text-gray-600 mb-8">Overview of system-wide statistics and metrics</p>

            {/* User Statistics */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">User Statistics</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-gray-500 text-sm mb-2">Total Users</h3>
                  <p className="text-4xl font-bold text-blue-600">{stats.totalUsers}</p>
                  <p className="text-sm text-gray-500 mt-2">All registered users</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-gray-500 text-sm mb-2">Admins</h3>
                  <p className="text-4xl font-bold text-red-600">{stats.admins}</p>
                  <p className="text-sm text-gray-500 mt-2">System administrators</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-gray-500 text-sm mb-2">Instructors</h3>
                  <p className="text-4xl font-bold text-green-600">{stats.instructors}</p>
                  <p className="text-sm text-gray-500 mt-2">Faculty members</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-gray-500 text-sm mb-2">Students</h3>
                  <p className="text-4xl font-bold text-purple-600">{stats.students}</p>
                  <p className="text-sm text-gray-500 mt-2">Enrolled students</p>
                </div>
              </div>
            </div>

            {/* Approval Statistics */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Approval Statistics</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-gray-500 text-sm mb-2">Approved Users</h3>
                  <p className="text-4xl font-bold text-green-600">{stats.approvedUsers}</p>
                  <p className="text-sm text-gray-500 mt-2">Active accounts</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-gray-500 text-sm mb-2">Pending Approval</h3>
                  <p className="text-4xl font-bold text-orange-600">{stats.pendingUsers}</p>
                  <p className="text-sm text-gray-500 mt-2">Awaiting approval</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-gray-500 text-sm mb-2">Approval Rate</h3>
                  <p className="text-4xl font-bold text-blue-600">{approvalRate}%</p>
                  <p className="text-sm text-gray-500 mt-2">Approved vs total</p>
                </div>
              </div>
            </div>

            {/* Course Statistics */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Course Statistics</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-gray-500 text-sm mb-2">Total Courses</h3>
                  <p className="text-4xl font-bold text-blue-600">{stats.totalCourses}</p>
                  <p className="text-sm text-gray-500 mt-2">All courses</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-gray-500 text-sm mb-2">Total Enrollments</h3>
                  <p className="text-4xl font-bold text-purple-600">{stats.totalEnrollments}</p>
                  <p className="text-sm text-gray-500 mt-2">Student enrollments</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-gray-500 text-sm mb-2">Avg Enrollments</h3>
                  <p className="text-4xl font-bold text-green-600">{avgEnrollmentsPerCourse}</p>
                  <p className="text-sm text-gray-500 mt-2">Per course</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-gray-500 text-sm mb-2">Total Lessons</h3>
                  <p className="text-4xl font-bold text-indigo-600">{stats.totalLessons}</p>
                  <p className="text-sm text-gray-500 mt-2">All lessons</p>
                </div>
              </div>
            </div>

            {/* Content Statistics */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Content Statistics</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-gray-500 text-sm mb-2">Assignments</h3>
                  <p className="text-4xl font-bold text-orange-600">{stats.totalAssignments}</p>
                  <p className="text-sm text-gray-500 mt-2">Total assignments</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-gray-500 text-sm mb-2">Quizzes</h3>
                  <p className="text-4xl font-bold text-pink-600">{stats.totalQuizzes}</p>
                  <p className="text-sm text-gray-500 mt-2">Total quizzes</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-gray-500 text-sm mb-2">Avg Lessons</h3>
                  <p className="text-4xl font-bold text-teal-600">{avgLessonsPerCourse}</p>
                  <p className="text-sm text-gray-500 mt-2">Per course</p>
                </div>
              </div>
            </div>

            {/* User Distribution Chart */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">User Distribution</h2>
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700">Students</span>
                      <span className="text-gray-700 font-bold">{stats.students} ({stats.totalUsers > 0 ? ((stats.students / stats.totalUsers) * 100).toFixed(1) : 0}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div 
                        className="bg-purple-600 h-4 rounded-full" 
                        style={{ width: `${stats.totalUsers > 0 ? (stats.students / stats.totalUsers) * 100 : 0}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700">Instructors</span>
                      <span className="text-gray-700 font-bold">{stats.instructors} ({stats.totalUsers > 0 ? ((stats.instructors / stats.totalUsers) * 100).toFixed(1) : 0}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div 
                        className="bg-green-600 h-4 rounded-full" 
                        style={{ width: `${stats.totalUsers > 0 ? (stats.instructors / stats.totalUsers) * 100 : 0}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700">Admins</span>
                      <span className="text-gray-700 font-bold">{stats.admins} ({stats.totalUsers > 0 ? ((stats.admins / stats.totalUsers) * 100).toFixed(1) : 0}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div 
                        className="bg-red-600 h-4 rounded-full" 
                        style={{ width: `${stats.totalUsers > 0 ? (stats.admins / stats.totalUsers) * 100 : 0}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <a
                  href="/admin/users"
                  className="bg-blue-600 text-white rounded-lg shadow-md p-6 hover:bg-blue-700 transition"
                >
                  <h3 className="text-xl font-bold mb-2">👥 Manage Users</h3>
                  <p className="text-blue-100">View and manage all users</p>
                </a>
                <a
                  href="/admin/courses"
                  className="bg-green-600 text-white rounded-lg shadow-md p-6 hover:bg-green-700 transition"
                >
                  <h3 className="text-xl font-bold mb-2">📚 Manage Courses</h3>
                  <p className="text-green-100">View and manage all courses</p>
                </a>
                <a
                  href="/admin"
                  className="bg-purple-600 text-white rounded-lg shadow-md p-6 hover:bg-purple-700 transition"
                >
                  <h3 className="text-xl font-bold mb-2">🏠 Dashboard</h3>
                  <p className="text-purple-100">Return to main dashboard</p>
                </a>
              </div>
            </div>

            {/* System Health */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">System Health</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">User Registration</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">Active</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Course Management</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">Active</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Assignment System</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">Active</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Quiz System</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">Active</span>
                </div>
                {stats.pendingUsers > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Pending Approvals</span>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">{stats.pendingUsers} Pending</span>
                  </div>
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
