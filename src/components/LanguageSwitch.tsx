import React from 'react';
import { Globe } from 'lucide-react';

type Language = 'en' | 'hi' | 'gu';

interface LanguageSwitchProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const LanguageSwitch: React.FC<LanguageSwitchProps> = ({ language, onLanguageChange }) => {
  const languages = [
    { code: 'en' as Language, name: 'English', flag: '🇺🇸' },
    { code: 'hi' as Language, name: 'हिंदी', flag: '🇮🇳' },
    { code: 'gu' as Language, name: 'ગુજરાતી', flag: '🇮🇳' },
  ];

  return (
    <div className="relative group">
      <button className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border-2 border-orange-200 hover:border-orange-300 transition-all duration-300">
        <Globe className="w-4 h-4 text-orange-600" />
        <span className="text-orange-800 font-medium">
          {languages.find(lang => lang.code === language)?.flag}
        </span>
      </button>
      
      <div className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-xl border-2 border-orange-200 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => onLanguageChange(lang.code)}
            className={`w-full px-4 py-3 text-left hover:bg-orange-50 transition-colors duration-200 flex items-center gap-3 ${
              language === lang.code ? 'bg-orange-100 text-orange-800' : 'text-gray-700'
            }`}
          >
            <span className="text-lg">{lang.flag}</span>
            <span className="font-medium">{lang.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSwitch;