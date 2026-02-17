interface LessonViewerProps {
  lesson: {
    id: number;
    title: string;
    content?: string;
    video_url?: string;
  };
}

export default function LessonViewer({ lesson }: LessonViewerProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">{lesson.title}</h2>
      
      {lesson.video_url && (
        <div className="mb-6">
          <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
            <iframe
              src={lesson.video_url}
              className="w-full h-full"
              allowFullScreen
              title={lesson.title}
            />
          </div>
        </div>
      )}
      
      {lesson.content && (
        <div className="prose max-w-none">
          <div dangerouslySetInnerHTML={{ __html: lesson.content }} />
        </div>
      )}
    </div>
  );
}
