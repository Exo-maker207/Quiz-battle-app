import React, { useState, useCallback, useMemo } from 'react';
import SubjectSelector from './components/SubjectSelector';
import QuizScreen from './components/QuizScreen';
import ScoreScreen from './components/ScoreScreen';
import Spinner from './components/Spinner';
import LanguageSelector from './components/LanguageSelector';
import { generateQuizQuestions } from './services/geminiService';
import { Subject, QuizQuestion, GameState, Level, LanguageCode } from './types';
import { TOTAL_QUESTIONS, QUESTION_TIMER_SECONDS } from './constants';
import { translations } from './i18n';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('selecting');
  const [language, setLanguage] = useState<LanguageCode | null>(null);
  const [subject, setSubject] = useState<Subject | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [useTimer, setUseTimer] = useState(true);
  const [timerDuration, setTimerDuration] = useState(QUESTION_TIMER_SECONDS);
  
  const t = useMemo(() => {
    const currentTranslations = language ? translations[language] : translations.en;
    return (key: string, replacements?: { [key: string]: string | number }) => {
        let translation = currentTranslations[key] || translations.en[key] || key;
        if (replacements) {
            Object.keys(replacements).forEach(rKey => {
                translation = translation.replace(`{${rKey}}`, String(replacements[rKey]));
            });
        }
        return translation;
    }
  }, [language]);

  const handleSelect = useCallback(async (selectedSubject: Subject, selectedLevel: Level, timerEnabled: boolean, duration: number) => {
    if (!language) return;
    setSubject(selectedSubject);
    setLevel(selectedLevel);
    setUseTimer(timerEnabled);
    setTimerDuration(duration);
    setGameState('loading');
    setError(null);
    try {
      const fetchedQuestions = await generateQuizQuestions(selectedSubject, selectedLevel, language);
      if (fetchedQuestions.length < TOTAL_QUESTIONS) {
          throw new Error("Not enough questions were generated. Please try again.");
      }
      setQuestions(fetchedQuestions);
      setCurrentQuestionIndex(0);
      setScore(0);
      setUserAnswers(new Array(TOTAL_QUESTIONS).fill(null));
      setGameState('playing');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setGameState('selecting');
    }
  }, [language]);

  const handleMoreQuestions = useCallback(async () => {
    if (!subject || !level || !language) return;

    setGameState('loading');
    setError(null);
    try {
      const fetchedQuestions = await generateQuizQuestions(subject, level, language);
      if (fetchedQuestions.length < TOTAL_QUESTIONS) {
        throw new Error("Not enough questions were generated. Please try again.");
      }
      setQuestions(fetchedQuestions);
      setCurrentQuestionIndex(0);
      setScore(0);
      setUserAnswers(new Array(TOTAL_QUESTIONS).fill(null));
      setGameState('playing');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setGameState('selecting');
    }
  }, [subject, level, language]);

  const handleAnswer = (selectedOption: string) => {
    if (userAnswers[currentQuestionIndex] !== null) return; // Already answered

    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = selectedOption;
    setUserAnswers(newAnswers);

    if (selectedOption === questions[currentQuestionIndex].correctAnswer) {
      setScore((prevScore) => prevScore + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
    } else {
      setGameState('finished');
    }
  };

  const handleRestart = () => {
    setGameState('selecting');
    setSubject(null);
    setLevel(null);
    setQuestions([]);
    setLanguage(null);
  };

  const renderContent = () => {
    if (!language) {
      return <LanguageSelector onSelect={setLanguage} />;
    }

    if (gameState === 'loading') {
      const tSubject = subject ? t(`subject${subject.replace(/\s/g, '')}`) : '';
      const tLevel = level ? t(`level${level.replace(/\s/g, '')}`) : '';
      return (
        <div className="flex items-center justify-center min-h-screen">
          <Spinner message={t('generatingQuestions', { subject: tSubject, level: tLevel })} />
        </div>
      );
    }

    if (gameState === 'playing' && subject && questions.length > 0) {
      return (
        <QuizScreen
          subject={subject}
          questions={questions}
          currentQuestionIndex={currentQuestionIndex}
          userAnswers={userAnswers}
          score={score}
          useTimer={useTimer}
          timerDuration={timerDuration}
          onAnswer={handleAnswer}
          onNext={handleNextQuestion}
          onExit={handleRestart}
          t={t}
        />
      );
    }

    if (gameState === 'finished') {
      return <ScoreScreen score={score} onRestart={handleRestart} onMoreQuestions={handleMoreQuestions} t={t} />;
    }

    return <SubjectSelector onSelect={handleSelect} t={t} />;
  };

  return (
    <main>
        {error && (
            <div className="bg-red-900 text-white p-4 fixed top-0 left-0 right-0 z-10 text-center">
                <strong>{t('errorPrefix')}</strong> {error}
            </div>
        )}
        {renderContent()}
    </main>
  );
};

export default App;