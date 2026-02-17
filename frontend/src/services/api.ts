import api from '@/lib/api';

// Auth Services
export const loginUser = async (credentials: { email: string; password: string }) => {
  const response = await api.post('/login', credentials);
  return response.data;
};

export const registerUser = async (data: { name: string; email: string; password: string; role: string }) => {
  const response = await api.post('/register', data);
  return response.data;
};

export const logoutUser = async () => {
  const response = await api.post('/logout');
  return response.data;
};

// Course Services
export const getCourses = async () => {
  const response = await api.get('/student/courses');
  return response.data;
};

export const createCourse = async (data: { title: string; description: string }) => {
  const response = await api.post('/instructor/courses', data);
  return response.data;
};

export const getInstructorCourses = async () => {
  const response = await api.get('/instructor/courses');
  return response.data;
};

// Lesson Services
export const getLessons = async (courseId: number) => {
  const response = await api.get(`/student/lessons/${courseId}`);
  return response.data;
};

export const createLesson = async (data: { course_id: number; title: string; content?: string; video_url?: string }) => {
  const response = await api.post('/instructor/lessons', data);
  return response.data;
};

// Enrollment Services
export const enrollInCourse = async (courseId: number) => {
  const response = await api.post('/student/enroll', { course_id: courseId });
  return response.data;
};

export const getEnrolledCourses = async () => {
  const response = await api.get('/student/enrolled');
  return response.data;
};

// Assignment Services
export const createAssignment = async (data: { course_id: number; title: string; description: string; deadline: string }) => {
  const response = await api.post('/instructor/assignments', data);
  return response.data;
};

export const uploadAssignment = async (data: FormData) => {
  const response = await api.post('/student/submissions', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const gradeSubmission = async (id: number, grade: number) => {
  const response = await api.post(`/instructor/grade/${id}`, { grade });
  return response.data;
};

// Quiz Services
export const createQuiz = async (data: { course_id: number; title: string; questions: any[] }) => {
  const response = await api.post('/instructor/quizzes', data);
  return response.data;
};

export const attemptQuiz = async (data: { quiz_id: number; answers: any }) => {
  const response = await api.post('/student/quiz/attempt', data);
  return response.data;
};

export const getResults = async () => {
  const response = await api.get('/student/results');
  return response.data;
};

// Admin Services
export const getUsers = async () => {
  const response = await api.get('/admin/users');
  return response.data;
};

export const getAdminCourses = async () => {
  const response = await api.get('/admin/courses');
  return response.data;
};

export const updateUser = async (id: number, data: any) => {
  const response = await api.put(`/admin/users/${id}`, data);
  return response.data;
};

export const deleteUser = async (id: number) => {
  const response = await api.delete(`/admin/users/${id}`);
  return response.data;
};

export const adminCreateCourse = async (data: { title: string; description: string; instructor_id: number }) => {
  const response = await api.post('/admin/courses', data);
  return response.data;
};

export const createInstructor = async (data: { name: string; email: string; password: string }) => {
  const response = await api.post('/admin/users/instructor', data);
  return response.data;
};

export const getPendingUsers = async () => {
  const response = await api.get('/admin/users/pending');
  return response.data;
};

export const approveUser = async (id: number) => {
  const response = await api.post(`/admin/users/${id}/approve`);
  return response.data;
};

// Additional CRUD operations
export const updateLesson = async (id: number, data: { title?: string; content?: string; video_url?: string }) => {
  const response = await api.put(`/instructor/lessons/${id}`, data);
  return response.data;
};

export const deleteLesson = async (id: number) => {
  const response = await api.delete(`/instructor/lessons/${id}`);
  return response.data;
};

export const updateAssignment = async (id: number, data: { title?: string; description?: string; deadline?: string }) => {
  const response = await api.put(`/instructor/assignments/${id}`, data);
  return response.data;
};

export const deleteAssignment = async (id: number) => {
  const response = await api.delete(`/instructor/assignments/${id}`);
  return response.data;
};

export const updateQuiz = async (id: number, data: { title?: string }) => {
  const response = await api.put(`/instructor/quizzes/${id}`, data);
  return response.data;
};

export const deleteQuiz = async (id: number) => {
  const response = await api.delete(`/instructor/quizzes/${id}`);
  return response.data;
};

export const updateCourse = async (id: number, data: { title?: string; description?: string }) => {
  const response = await api.put(`/instructor/courses/${id}`, data);
  return response.data;
};

export const deleteCourse = async (id: number) => {
  const response = await api.delete(`/instructor/courses/${id}`);
  return response.data;
};
