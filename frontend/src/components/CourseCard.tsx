interface CourseCardProps {
  course: {
    id: number;
    title: string;
    description: string;
    instructor?: {
      name: string;
    };
  };
  onEnroll?: (id: number) => void;
  onView?: (id: number) => void;
  showEnroll?: boolean;
}

export default function CourseCard({ course, onEnroll, onView, showEnroll = false }: CourseCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <h3 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h3>
      <p className="text-gray-600 mb-4">{course.description}</p>
      {course.instructor && (
        <p className="text-sm text-gray-500 mb-4">
          Instructor: {course.instructor.name}
        </p>
      )}
      <div className="flex space-x-2">
        {showEnroll && onEnroll && (
          <button
            onClick={() => onEnroll(course.id)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Enroll
          </button>
        )}
        {onView && (
          <button
            onClick={() => onView(course.id)}
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
          >
            View Details
          </button>
        )}
      </div>
    </div>
  );
}
