import { Subject, Level, Language } from './types';

export const TOTAL_QUESTIONS = 10;
export const QUESTION_TIMER_SECONDS = 20; // Default
export const MIN_TIMER_DURATION = 5;
export const MAX_TIMER_DURATION = 60;

export const SUBJECTS: Subject[] = [
  'History',
  'Biology',
  'Physics',
  'Chemistry',
  'Geography',
  'Psychology',
  'Languages',
  'Ethical Hacking',
  'System Management',
  'Computer Analysis',
  'Arts',
  'Music',
  'Architecture',
  'Software Development',
  'Software Engineering',
  'Software Management',
  'Medicine',
  'Pharmacy',
  'Nursing',
  'Multimedia Production',
  'Web Development',
  'Networking',
  'Debates',
];

export const LEVELS: Level[] = ['Beginners', 'Intermediate', 'Advanced', 'Expert', 'PhD'];

export const LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'ko', name: 'Korean', nativeName: '한국어' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
];