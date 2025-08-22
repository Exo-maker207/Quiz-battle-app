export type Subject = 'History' | 'Biology' | 'Physics' | 'Chemistry' | 'Geography' | 'Psychology' | 'Languages' | 'Ethical Hacking' | 'System Management' | 'Computer Analysis' | 'Arts' | 'Music' | 'Architecture' | 'Software Development' | 'Software Engineering' | 'Software Management' | 'Medicine' | 'Pharmacy' | 'Nursing' | 'Multimedia Production' | 'Web Development' | 'Networking' | 'Debates';
export type Level = 'Beginners' | 'Intermediate' | 'Advanced' | 'Expert' | 'PhD';

export type LanguageCode = 'en' | 'fr' | 'ko' | 'zh' | 'ja' | 'ar' | 'es' | 'pt' | 'ru';

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export type GameState = 'selecting' | 'loading' | 'playing' | 'finished';