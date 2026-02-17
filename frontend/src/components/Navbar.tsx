'use client';

import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function Navbar() {
  const { user, logout } = useAuth();

  if (!user) return null;

  const getNavLinks = () => {
    switch (user.role) {
      case 'admin':
        return [
          { href: '/admin', label: 'Dashboard' },
          { href: '/admin/users', label: 'Users' },
          { href: '/admin/courses', label: 'Courses' },
        ];
      case 'instructor':
        return [
          { href: '/instructor', label: 'Dashboard' },
          { href: '/instructor/courses', label: 'My Courses' },
          { href: '/instructor/create-course', label: 'Create Course' },
        ];
      case 'student':
        return [
          { href: '/student', label: 'Dashboard' },
          { href: '/student/courses', label: 'All Courses' },
          { href: '/student/enrolled', label: 'My Courses' },
          { href: '/student/results', label: 'Results' },
        ];
      default:
        return [];
    }
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-xl font-bold">
              Learning System
            </Link>
            <div className="hidden md:flex space-x-4">
              {getNavLinks().map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:bg-blue-700 px-3 py-2 rounded transition"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-4 ml-auto">
            <span className="text-sm">{user.name} ({user.role})</span>
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
