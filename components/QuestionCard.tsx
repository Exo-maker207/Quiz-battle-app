import React from 'react';
import { QuizQuestion } from '../types';

interface QuestionCardProps {
  question: QuizQuestion;
  userAnswer: string | null;
  onAnswer: (answer: string) => void;
  timeUp: boolean;
  t: (key: string) => string;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, userAnswer, onAnswer, timeUp, t }) => {
  const isAnswered = userAnswer !== null || timeUp;

  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return 'bg-slate-700 hover:bg-slate-600 border-slate-600 hover:border-cyan-400';
    }
    if (option === question.correctAnswer) {
      return 'bg-green-500/30 border-green-500 text-white animate-pulse-once';
    }
    if (option === userAnswer && option !== question.correctAnswer) {
      return 'bg-red-500/30 border-red-500 text-white';
    }
    return 'bg-slate-700 border-slate-600 opacity-60';
  };

  return (
    <div className="bg-slate-800/50 p-6 md:p-8 rounded-xl shadow-2xl border border-slate-700 w-full max-w-3xl">
      <h2 className="text-xl md:text-2xl font-bold text-slate-100 mb-6">{question.question}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => onAnswer(option)}
            disabled={isAnswered}
            className={`w-full p-4 rounded-lg text-left text-slate-200 font-medium border-2 transition-all duration-300 ease-in-out transform hover:scale-105 disabled:cursor-not-allowed disabled:transform-none ${getButtonClass(option)}`}
          >
            {option}
          </button>
        ))}
      </div>
      {isAnswered && (
        <div className="mt-6 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
            <h3 className="font-bold text-cyan-400">
                {timeUp && userAnswer === null ? t('timesUpExplanation') : t('explanation')}
            </h3>
            <p className="text-slate-300 mt-1">{question.explanation}</p>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;