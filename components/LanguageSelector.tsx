import React from 'react';
import { LANGUAGES } from '../constants';
import { LanguageCode } from '../types';
import { translations } from '../i18n';

interface LanguageSelectorProps {
  onSelect: (language: LanguageCode) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onSelect }) => {
  // We use English as the default for the welcome screen itself
  const t = translations['en'];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gradient-to-br from-slate-900 to-slate-800 text-center">
      <div className="text-center mb-10">
        <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">
          {t.welcomeTitle}
        </h1>
        <p className="mt-4 text-xl text-slate-300">{t.selectLanguage}</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-2xl w-full">
        {LANGUAGES.map((lang) => (
          <button
            key={lang.code}
            onClick={() => onSelect(lang.code)}
            className="group relative flex flex-col items-center justify-center p-6 bg-slate-800/50 rounded-lg shadow-lg border border-slate-700 hover:border-cyan-400 transform hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-50"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
            <span className="relative text-xl font-semibold text-slate-200 group-hover:text-white transition-colors duration-300">{lang.nativeName}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSelector;