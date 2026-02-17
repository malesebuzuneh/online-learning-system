'use client';

import { useState } from 'react';
import { attemptQuiz } from '@/services/api';

interface Question {
  id: number;
  question_text: string;
  options: string[];
}

interface QuizComponentProps {
  quiz: {
    id: number;
    title: string;
    questions: Question[];
  };
  onComplete?: () => void;
}

export default function QuizComponent({ quiz, onComplete }: QuizComponentProps) {
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnswerChange = (questionId: number, answer: string) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await attemptQuiz({
        quiz_id: quiz.id,
        answers,
      });
      setResult(response);
      alert(`Quiz completed! Score: ${response.score}%`);
      onComplete?.();
    } catch (error) {
      alert('Failed to submit quiz');
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-green-600 mb-4">Quiz Completed!</h2>
        <p className="text-xl">Your Score: {result.score}%</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">{quiz.title}</h2>
      <form onSubmit={handleSubmit}>
        {quiz.questions.map((question, index) => (
          <div key={question.id} className="mb-6">
            <p className="font-semibold mb-3">
              {index + 1}. {question.question_text}
            </p>
            <div className="space-y-2">
              {question.options.map((option, optIndex) => (
                <label key={optIndex} className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option}
                    onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                    className="form-radio"
                    required
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
        <button
          type="submit"
          disabled={submitting}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition disabled:bg-gray-400"
        >
          {submitting ? 'Submitting...' : 'Submit Quiz'}
        </button>
      </form>
    </div>
  );
}
