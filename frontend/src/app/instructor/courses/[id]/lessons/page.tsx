'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { createLesson, updateLesson, deleteLesson } from '@/services/api';
import api from '@/lib/api';

export default function ManageLessons() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;
  const [course, setCourse] = useState<any>(null);
  const [lessons, setLessons] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingLesson, setEditingLesson] = useState<any>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCourse();
  }, [courseId]);

  const fetchCourse = async () => {
    try {
      const response = await api.get(`/instructor/courses`);
      const foundCourse = response.data.find((c: any) => c.id === parseInt(courseId));
      setCourse(foundCourse);
      setLessons(foundCourse?.lessons || []);
    } catch (error) {
      console.error('Failed to fetch course');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingLesson) {
        await updateLesson(editingLesson.id, {
          title,
          content,
          video_url: videoUrl || undefined,
        });
        alert('Lesson updated successfully!');
      } else {
        await createLesson({
          course_id: parseInt(courseId),
          title,
          content,
          video_url: videoUrl || undefined,
        });
        alert('Lesson added successfully!');
      }
      resetForm();
      fetchCourse();
    } catch (error) {
      alert(editingLesson ? 'Failed to update lesson' : 'Failed to add lesson');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (lesson: any) => {
    setEditingLesson(lesson);
    setTitle(lesson.title);
    setContent(lesson.content || '');
    setVideoUrl(lesson.video_url || '');
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this lesson?')) {
      try {
        await deleteLesson(id);
        alert('Lesson deleted successfully!');
        fetchCourse();
      } catch (error) {
        alert('Failed to delete lesson');
      }
    }
  };

  const resetForm = () => {
    setTitle('');
    setContent('');
    setVideoUrl('');
    setShowForm(false);
    setEditingLesson(null);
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
                Manage Lessons: {course?.title}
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
                {showForm ? 'Cancel' : 'Add New Lesson'}
              </button>
            </div>

            {showForm && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <h2 className="text-2xl font-bold mb-4">
                  {editingLesson ? 'Edit Lesson' : 'Add New Lesson'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Lesson Title *</label>
                    <input
                      type="text"
                      placeholder="e.g., Introduction to Programming"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Video URL (Optional)</label>
                    <input
                      type="url"
                      placeholder="https://www.youtube.com/watch?v=..."
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      YouTube, Vimeo, or any video URL
                    </p>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Lesson Content</label>
                    <textarea
                      placeholder="Enter lesson content, notes, or description..."
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={8}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition disabled:bg-gray-400"
                  >
                    {loading ? (editingLesson ? 'Updating...' : 'Adding...') : (editingLesson ? 'Update Lesson' : 'Add Lesson')}
                  </button>
                  {editingLesson && (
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
              <h2 className="text-2xl font-bold mb-4">Course Lessons</h2>
              {lessons.length === 0 ? (
                <p className="text-gray-500">No lessons yet. Add your first lesson above!</p>
              ) : (
                <div className="space-y-4">
                  {lessons.map((lesson: any, index: number) => (
                    <div key={lesson.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-800">
                            {index + 1}. {lesson.title}
                          </h3>
                          {lesson.video_url && (
                            <p className="text-sm text-blue-600 mt-1">
                              📹 Video: {lesson.video_url}
                            </p>
                          )}
                          {lesson.content && (
                            <p className="text-gray-600 mt-2 whitespace-pre-wrap">{lesson.content}</p>
                          )}
                        </div>
                        <div className="flex space-x-2 ml-4">
                          <button
                            onClick={() => handleEdit(lesson)}
                            className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition text-sm"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(lesson.id)}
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
