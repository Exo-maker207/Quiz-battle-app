import React, { useState } from 'react';
import { SUBJECTS, LEVELS, QUESTION_TIMER_SECONDS, MIN_TIMER_DURATION, MAX_TIMER_DURATION } from '../constants';
import { Subject, Level } from '../types';
import Icon from './Icon';

interface SubjectSelectorProps {
  onSelect: (subject: Subject, level: Level, useTimer: boolean, duration: number) => void;
  t: (key: string) => string;
}

const SubjectSelector: React.FC<SubjectSelectorProps> = ({ onSelect, t }) => {
  const [view, setView] = useState<'subjects' | 'levels'>('subjects');
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [timerEnabled, setTimerEnabled] = useState(true);
  const [timerDuration, setTimerDuration] = useState(QUESTION_TIMER_SECONDS);

  const handleSubjectClick = (subject: Subject) => {
    setSelectedSubject(subject);
    setView('levels');
  };

  const handleBack = () => {
    setView('subjects');
    setSelectedSubject(null);
  };
  
  const renderSubjectSelector = () => (
     <>
      <div className="text-center mb-8">
        <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">
          {t('title')}
        </h1>
        <p className="mt-4 text-lg text-slate-300">{t('chooseSubject')}</p>
      </div>

      <div className="flex flex-col items-center justify-center space-y-4 text-slate-300 mb-8 w-full max-w-xs">
        <div className="flex items-center space-x-4">
            <span className={`font-medium transition-colors ${!timerEnabled ? 'text-white' : ''}`}>{t('untimed')}</span>
            <label htmlFor="timer-toggle" className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                id="timer-toggle" 
                className="sr-only peer" 
                checked={timerEnabled}
                onChange={() => setTimerEnabled(!timerEnabled)}
              />
              <div className="w-11 h-6 bg-slate-700 rounded-full peer peer-focus:ring-2 peer-focus:ring-cyan-500/50 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
            </label>
            <span className={`font-medium transition-colors ${timerEnabled ? 'text-white' : ''}`}>{t('timed')}</span>
        </div>

        {timerEnabled && (
            <div className="w-full text-center pt-4">
                <label htmlFor="timer-duration" className="block mb-2 text-sm font-medium text-slate-300">
                    {t('secondsPerQuestion')} <span className="font-bold text-white">{timerDuration}s</span>
                </label>
                <input
                    id="timer-duration"
                    type="range"
                    min={MIN_TIMER_DURATION}
                    max={MAX_TIMER_DURATION}
                    value={timerDuration}
                    onChange={(e) => setTimerDuration(Number(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
            </div>
        )}
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 max-w-4xl w-full">
        {SUBJECTS.map((subject) => (
          <button
            key={subject}
            onClick={() => handleSubjectClick(subject)}
            className="group relative flex flex-col items-center justify-center p-6 bg-slate-800/50 rounded-lg shadow-lg border border-slate-700 hover:border-cyan-400 transform hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-50"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
            <div className="relative text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300">
                <Icon name={subject} className="w-12 h-12 mb-3" />
            </div>
            <span className="relative text-lg font-semibold text-slate-200 group-hover:text-white transition-colors duration-300 text-center">{t(`subject${subject.replace(/\s/g, '')}`)}</span>
          </button>
        ))}
      </div>
     </>
  );

  const renderLevelSelector = () => (
    <>
      <div className="text-center mb-8 w-full max-w-4xl">
        <button onClick={handleBack} className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors mb-4 group absolute top-4 left-4 md:top-6 md:left-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          {t('backToSubjects')}
        </button>
        <div className="flex items-center justify-center gap-4 mb-4">
            <Icon name={selectedSubject!} className="w-12 h-12 text-cyan-400" />
            <h1 className="text-4xl md:text-5xl font-bold text-slate-100">{t(`subject${selectedSubject!.replace(/\s/g, '')}`)}</h1>
        </div>
        <p className="text-lg text-slate-300">{t('selectDifficulty')}</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 max-w-4xl w-full">
        {LEVELS.map((level) => (
          <button
            key={level}
            onClick={() => onSelect(selectedSubject!, level, timerEnabled, timerDuration)}
            className="group relative flex flex-col items-center justify-center p-6 bg-slate-800/50 rounded-lg shadow-lg border border-slate-700 hover:border-violet-400 transform hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-opacity-50"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
            <span className="relative text-lg font-semibold text-slate-200 group-hover:text-white transition-colors duration-300">{t(`level${level.replace(/\s/g, '')}`)}</span>
          </button>
        ))}
      </div>
    </>
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gradient-to-br from-slate-900 to-slate-800 relative">
      {view === 'subjects' ? renderSubjectSelector() : renderLevelSelector()}
    </div>
  );
};

export default SubjectSelector;