interface FeedbackSectionProps {
  feedback?: string;
  grade?: number;
}

export default function FeedbackSection({ feedback, grade }: FeedbackSectionProps) {
  if (!feedback && grade === undefined) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-yellow-800">Awaiting instructor feedback...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-4">Instructor Feedback</h3>
      
      {grade !== undefined && (
        <div className="mb-4">
          <span className="text-gray-600">Grade: </span>
          <span className={`text-2xl font-bold ${
            grade >= 70 ? 'text-green-600' : 'text-red-600'
          }`}>
            {grade}%
          </span>
        </div>
      )}
      
      {feedback && (
        <div className="bg-gray-50 rounded p-4">
          <p className="text-gray-700">{feedback}</p>
        </div>
      )}
    </div>
  );
}
