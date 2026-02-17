'use client';

import { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { getUsers, deleteUser, updateUser, getPendingUsers, approveUser, createInstructor, getAdminCourses } from '@/services/api';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [pendingUsers, setPendingUsers] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editRole, setEditRole] = useState('');
  const [showInstructorForm, setShowInstructorForm] = useState(false);
  const [instructorName, setInstructorName] = useState('');
  const [instructorEmail, setInstructorEmail] = useState('');
  const [instructorPassword, setInstructorPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setDataLoading(true);
    try {
      await Promise.all([
        fetchUsers(),
        fetchPendingUsers(),
        fetchCourses()
      ]);
    } catch (error) {
      console.error('Failed to fetch data');
    } finally {
      setDataLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      console.error('Failed to fetch users');
    }
  };

  const fetchCourses = async () => {
    try {
      const data = await getAdminCourses();
      setCourses(data);
    } catch (error) {
      console.error('Failed to fetch courses');
    }
  };

  const fetchPendingUsers = async () => {
    try {
      const data = await getPendingUsers();
      setPendingUsers(data);
    } catch (error) {
      console.error('Failed to fetch pending users');
    }
  };

  const handleApproveUser = async (id: number) => {
    try {
      await approveUser(id);
      alert('User approved successfully');
      fetchUsers();
      fetchPendingUsers();
    } catch (error) {
      alert('Failed to approve user');
    }
  };

  const handleCreateInstructor = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createInstructor({
        name: instructorName,
        email: instructorEmail,
        password: instructorPassword
      });
      alert('Instructor created successfully!');
      setInstructorName('');
      setInstructorEmail('');
      setInstructorPassword('');
      setShowInstructorForm(false);
      fetchUsers();
    } catch (error) {
      alert('Failed to create instructor');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (id: number) => {
    if (confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(id);
        alert('User deleted successfully');
        fetchUsers();
      } catch (error) {
        alert('Failed to delete user');
      }
    }
  };

  const handleEditUser = (user: any) => {
    setEditingUser(user);
    setEditName(user.name);
    setEditEmail(user.email);
    setEditRole(user.role);
    setShowEditModal(true);
  };

  const handleUpdateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateUser(editingUser.id, {
        name: editName,
        email: editEmail,
        role: editRole
      });
      alert('User updated successfully');
      setShowEditModal(false);
      setEditingUser(null);
      fetchUsers();
    } catch (error) {
      alert('Failed to update user');
    }
  };

  const stats = {
    totalUsers: users.length,
    admins: users.filter((u: any) => u.role === 'admin').length,
    instructors: users.filter((u: any) => u.role === 'instructor').length,
    students: users.filter((u: any) => u.role === 'student').length,
    approvedUsers: users.filter((u: any) => u.approved).length,
    pendingApprovals: pendingUsers.length,
    totalCourses: courses.length,
    totalEnrollments: courses.reduce((acc: number, c: any) => acc + (c.enrollments?.length || 0), 0),
    totalLessons: courses.reduce((acc: number, c: any) => acc + (c.lessons?.length || 0), 0),
  };

  if (dataLoading) {
    return (
      <ProtectedRoute allowedRoles={['admin']}>
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
          <div className="text-2xl text-gray-600">Loading dashboard...</div>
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
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
              <p className="text-gray-600">Welcome back! Here's what's happening with your platform.</p>
            </div>

            {/* Pending Approvals Alert */}
            {pendingUsers.length > 0 && (
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg shadow-md">
                <div className="flex items-center mb-2">
                  <span className="text-2xl mr-3">⚠️</span>
                  <h3 className="text-xl font-bold text-yellow-800">
                    {pendingUsers.length} User{pendingUsers.length > 1 ? 's' : ''} Awaiting Approval
                  </h3>
                </div>
                <p className="text-yellow-700 mb-4">Review and approve new student registrations</p>
                <div className="space-y-3">
                  {pendingUsers.slice(0, 3).map((user: any) => (
                    <div key={user.id} className="bg-white rounded-lg p-4 flex justify-between items-center shadow-sm">
                      <div>
                        <p className="font-bold text-gray-800">{user.name}</p>
                        <p className="text-sm text-gray-600">{user.email}</p>
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded mt-1 inline-block">
                          {user.role}
                        </span>
                      </div>
                      <button
                        onClick={() => handleApproveUser(user.id)}
                        className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition font-semibold"
                      >
                        Approve
                      </button>
                    </div>
                  ))}
                  {pendingUsers.length > 3 && (
                    <a
                      href="/admin/users"
                      className="block text-center text-yellow-700 hover:text-yellow-800 font-semibold"
                    >
                      View all {pendingUsers.length} pending approvals →
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Statistics Overview */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">System Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold opacity-90">Total Users</h3>
                    <span className="text-3xl">👥</span>
                  </div>
                  <p className="text-4xl font-bold mb-1">{stats.totalUsers}</p>
                  <p className="text-sm opacity-80">{stats.approvedUsers} approved</p>
                </div>

                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold opacity-90">Instructors</h3>
                    <span className="text-3xl">👨‍🏫</span>
                  </div>
                  <p className="text-4xl font-bold mb-1">{stats.instructors}</p>
                  <p className="text-sm opacity-80">Faculty members</p>
                </div>

                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold opacity-90">Students</h3>
                    <span className="text-3xl">👨‍🎓</span>
                  </div>
                  <p className="text-4xl font-bold mb-1">{stats.students}</p>
                  <p className="text-sm opacity-80">Enrolled learners</p>
                </div>

                <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold opacity-90">Total Courses</h3>
                    <span className="text-3xl">📚</span>
                  </div>
                  <p className="text-4xl font-bold mb-1">{stats.totalCourses}</p>
                  <p className="text-sm opacity-80">{stats.totalLessons} lessons</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <button
                  onClick={() => setShowInstructorForm(!showInstructorForm)}
                  className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition text-left border-2 border-transparent hover:border-green-500"
                >
                  <div className="flex items-center mb-3">
                    <span className="text-4xl mr-4">➕</span>
                    <h3 className="text-xl font-bold text-gray-800">Create Instructor</h3>
                  </div>
                  <p className="text-gray-600">Add new faculty members to the system</p>
                </button>

                <a
                  href="/admin/users"
                  className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition border-2 border-transparent hover:border-blue-500"
                >
                  <div className="flex items-center mb-3">
                    <span className="text-4xl mr-4">👥</span>
                    <h3 className="text-xl font-bold text-gray-800">Manage Users</h3>
                  </div>
                  <p className="text-gray-600">View, edit, and manage all users</p>
                </a>

                <a
                  href="/admin/courses"
                  className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition border-2 border-transparent hover:border-purple-500"
                >
                  <div className="flex items-center mb-3">
                    <span className="text-4xl mr-4">📚</span>
                    <h3 className="text-xl font-bold text-gray-800">Manage Courses</h3>
                  </div>
                  <p className="text-gray-600">Oversee all courses and content</p>
                </a>

                <a
                  href="/admin/reports"
                  className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition border-2 border-transparent hover:border-indigo-500"
                >
                  <div className="flex items-center mb-3">
                    <span className="text-4xl mr-4">📈</span>
                    <h3 className="text-xl font-bold text-gray-800">View Reports</h3>
                  </div>
                  <p className="text-gray-600">Detailed analytics and statistics</p>
                </a>
              </div>
            </div>

            {/* Create Instructor Form */}
            {showInstructorForm && (
              <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border-2 border-green-500">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Create Instructor Account</h2>
                  <button
                    onClick={() => setShowInstructorForm(false)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ✕
                  </button>
                </div>
                <form onSubmit={handleCreateInstructor} className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Full Name *</label>
                    <input
                      type="text"
                      placeholder="Enter instructor's full name"
                      value={instructorName}
                      onChange={(e) => setInstructorName(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Email *</label>
                    <input
                      type="email"
                      placeholder="Enter instructor's email"
                      value={instructorEmail}
                      onChange={(e) => setInstructorEmail(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Password *</label>
                    <input
                      type="password"
                      placeholder="Enter initial password (min 8 characters)"
                      value={instructorPassword}
                      onChange={(e) => setInstructorPassword(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                      minLength={8}
                    />
                  </div>
                  <div className="flex space-x-3 pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition font-semibold disabled:bg-gray-400"
                    >
                      {loading ? 'Creating...' : 'Create Instructor'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowInstructorForm(false)}
                      className="bg-gray-500 text-white px-8 py-3 rounded-lg hover:bg-gray-600 transition font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Recent Users Table */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Recent Users</h2>
                <a
                  href="/admin/users"
                  className="text-blue-600 hover:text-blue-700 font-semibold"
                >
                  View All →
                </a>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b-2 border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Role</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {users.slice(0, 5).map((user: any) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-800">{user.name}</td>
                        <td className="px-6 py-4 text-gray-600">{user.email}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            user.role === 'admin' ? 'bg-red-100 text-red-800' :
                            user.role === 'instructor' ? 'bg-green-100 text-green-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {user.approved ? (
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                              ✓ Approved
                            </span>
                          ) : (
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">
                              ⏳ Pending
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleEditUser(user)}
                            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition mr-2 text-sm font-semibold"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition text-sm font-semibold"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Edit User Modal */}
            {showEditModal && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-xl p-8 w-full max-w-md shadow-2xl">
                  <h2 className="text-2xl font-bold mb-6 text-gray-800">Edit User</h2>
                  <form onSubmit={handleUpdateUser} className="space-y-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Name *</label>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Email *</label>
                      <input
                        type="email"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Role *</label>
                      <select
                        value={editRole}
                        onChange={(e) => setEditRole(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      >
                        <option value="admin">Admin</option>
                        <option value="instructor">Instructor</option>
                        <option value="student">Student</option>
                      </select>
                    </div>
                    <div className="flex space-x-3 pt-4">
                      <button
                        type="submit"
                        className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
                      >
                        Update User
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowEditModal(false)}
                        className="flex-1 bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
