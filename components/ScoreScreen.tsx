import React from 'react';
import { TOTAL_QUESTIONS } from '../constants';

interface ScoreScreenProps {
  score: number;
  onRestart: () => void;
  onMoreQuestions: () => void;
  t: (key: string) => string;
}

const ScoreScreen: React.FC<ScoreScreenProps> = ({ score, onRestart, onMoreQuestions, t }) => {
    const percentage = (score / TOTAL_QUESTIONS) * 100;
    
    const getFeedback = () => {
        if (percentage >= 80) return t('feedbackExcellent');
        if (percentage >= 50) return t('feedbackGood');
        return t('feedbackRetry');
    }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gradient-to-br from-slate-900 to-slate-800 text-center">
        <div className="bg-slate-800/50 p-8 rounded-xl shadow-2xl border border-slate-700">
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500 mb-2">{t('quizComplete')}</h1>
            <p className="text-slate-300 text-lg mb-6">{getFeedback()}</p>
            <p className="text-6xl font-bold text-white mb-4">
            {score} <span className="text-3xl text-slate-400">/ {TOTAL_QUESTIONS}</span>
            </p>
            <div className="w-full bg-slate-700 rounded-full h-4 mb-8">
                <div 
                    className="bg-gradient-to-r from-cyan-500 to-violet-500 h-4 rounded-full"
                    style={{width: `${percentage}%`}}
                ></div>
            </div>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button
                    onClick={onMoreQuestions}
                    className="px-10 py-4 bg-violet-600 text-white font-bold rounded-lg shadow-lg hover:bg-violet-700 transition-colors duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-opacity-75"
                >
                    {t('moreQuestions')}
                </button>
                <button
                    onClick={onRestart}
                    className="px-10 py-4 bg-cyan-600 text-white font-bold rounded-lg shadow-lg hover:bg-cyan-700 transition-colors duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75"
                >
                    {t('playAgain')}
                </button>
            </div>
      </div>
    </div>
  );
};

export default ScoreScreen;