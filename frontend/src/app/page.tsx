'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useEffect } from 'react';

export default function Home() {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    // Only redirect if user is logged in and not loading
    if (!isLoading && user) {
      if (user.role === 'admin') router.push('/admin');
      else if (user.role === 'instructor') router.push('/instructor');
      else router.push('/student');
    }
  }, [user, isLoading, router]);

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  // Show landing page (will redirect if logged in)
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center text-white mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Welcome to Online Learning System
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            Empower your learning journey with our comprehensive platform
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6">
          <button
            onClick={() => router.push('/login')}
            className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-lg"
          >
            Login
          </button>
          <button
            onClick={() => router.push('/register')}
            className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-lg"
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
