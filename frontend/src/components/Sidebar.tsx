'use client';

import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const { user } = useAuth();
  const pathname = usePathname();

  if (!user) return null;

  const getMenuItems = () => {
    switch (user.role) {
      case 'admin':
        return [
          { href: '/admin', label: 'Dashboard', icon: '📊' },
          { href: '/admin/users', label: 'Manage Users', icon: '👥' },
          { href: '/admin/courses', label: 'Manage Courses', icon: '📚' },
          { href: '/admin/reports', label: 'Reports', icon: '📈' },
        ];
      case 'instructor':
        return [
          { href: '/instructor', label: 'Dashboard', icon: '📊' },
          { href: '/instructor/courses', label: 'My Courses', icon: '📚' },
          { href: '/instructor/create-course', label: 'Create Course', icon: '➕' },
          { href: '/instructor/assignments', label: 'Assignments', icon: '📝' },
          { href: '/instructor/quizzes', label: 'Quizzes', icon: '❓' },
        ];
      case 'student':
        return [
          { href: '/student', label: 'Dashboard', icon: '📊' },
          { href: '/student/courses', label: 'Browse Courses', icon: '🔍' },
          { href: '/student/enrolled', label: 'My Courses', icon: '📚' },
          { href: '/student/assignments', label: 'Assignments', icon: '📝' },
          { href: '/student/quizzes', label: 'Quizzes', icon: '❓' },
          { href: '/student/results', label: 'My Results', icon: '🎯' },
        ];
      default:
        return [];
    }
  };

  return (
    <aside className="w-64 bg-gray-800 text-white min-h-screen p-4">
      <div className="space-y-2">
        {getMenuItems().map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center space-x-3 px-4 py-3 rounded transition ${
              pathname === item.href
                ? 'bg-blue-600'
                : 'hover:bg-gray-700'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </aside>
  );
}
