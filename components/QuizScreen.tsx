import React, { useState, useEffect } from 'react';
import { QuizQuestion, Subject } from '../types';
import QuestionCard from './QuestionCard';
import Timer from './Timer';
import { TOTAL_QUESTIONS } from '../constants';

interface QuizScreenProps {
  subject: Subject;
  questions: QuizQuestion[];
  currentQuestionIndex: number;
  userAnswers: (string | null)[];
  score: number;
  useTimer: boolean;
  timerDuration: number;
  onAnswer: (answer: string) => void;
  onNext: () => void;
  onExit: () => void;
  t: (key: string, replacements?: { [key: string]: string | number }) => string;
}

const QuizScreen: React.FC<QuizScreenProps> = ({
  subject,
  questions,
  currentQuestionIndex,
  userAnswers,
  score,
  useTimer,
  timerDuration,
  onAnswer,
  onNext,
  onExit,
  t,
}) => {
  const [timeLeft, setTimeLeft] = useState(timerDuration);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const currentQuestion = questions[currentQuestionIndex];
  const userAnswer = userAnswers[currentQuestionIndex] ?? null;

  useEffect(() => {
    if (!useTimer) return;

    setTimeLeft(timerDuration);

    if (userAnswer !== null) {
      return; // Don't start a timer if the question is already answered
    }

    const timerId = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timerId);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [currentQuestionIndex, userAnswer, useTimer, timerDuration]);

  const progressPercentage = ((currentQuestionIndex) / TOTAL_QUESTIONS) * 100;
  const timeUp = useTimer && userAnswer === null && timeLeft === 0;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="w-full max-w-3xl mb-4">
        <div className="flex justify-between items-center mb-2 text-slate-300">
          <div>
            <h1 className="text-2xl font-bold text-cyan-400">{t(`subject${subject.replace(/\s/g, '')}`)}</h1>
             <button
                onClick={() => setShowExitConfirm(true)}
                className="text-sm text-slate-400 hover:text-red-400 transition-colors duration-200 flex items-center gap-1 group"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-500 group-hover:text-red-400 transition-colors" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                {t('exitQuiz')}
              </button>
          </div>
          <div className="text-right">
             <div className="text-lg font-semibold">{t('score')} <span className="text-white">{score}</span></div>
             <div className="text-sm text-slate-400">
                {t('questionOf', { current: currentQuestionIndex + 1, total: TOTAL_QUESTIONS })}
             </div>
          </div>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2.5">
          <div 
            className="bg-cyan-500 h-2.5 rounded-full transition-all duration-500 ease-out" 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {useTimer && (
          <div className="mb-4">
            <Timer timeLeft={timeLeft} totalTime={timerDuration} />
          </div>
      )}

      <QuestionCard
        question={currentQuestion}
        userAnswer={userAnswer}
        onAnswer={onAnswer}
        timeUp={timeUp}
        t={t}
      />

      {(userAnswer !== null || timeUp) && (
        <button
          onClick={onNext}
          className="mt-8 px-8 py-3 bg-violet-600 text-white font-bold rounded-lg shadow-lg hover:bg-violet-700 transition-colors duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-opacity-75"
        >
          {currentQuestionIndex < TOTAL_QUESTIONS - 1 ? t('nextQuestion') : t('finishQuiz')}
        </button>
      )}

      {showExitConfirm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-fade-in-fast">
            <div className="bg-slate-800 rounded-lg shadow-xl p-6 max-w-sm w-full border border-slate-700 text-center">
                <h2 className="text-2xl font-bold text-white mb-4">{t('exitConfirmTitle')}</h2>
                <p className="text-slate-300 mb-6">{t('exitConfirmMessage')}</p>
                <div className="flex justify-center gap-4">
                    <button
                        onClick={() => setShowExitConfirm(false)}
                        className="px-6 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white font-semibold transition-colors w-1/2"
                    >
                        {t('resumeQuiz')}
                    </button>
                    <button
                        onClick={onExit}
                        className="px-6 py-2 rounded-lg bg-slate-600 hover:bg-slate-500 text-white font-semibold transition-colors w-1/2"
                    >
                        {t('confirmExit')}
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default QuizScreen;