import React from 'react';
import { Gift, Sparkles } from 'lucide-react';
import { translations } from '../utils/translations';

type Language = 'en' | 'hi' | 'gu';

interface SurpriseButtonProps {
  onClick: () => void;
  clickCount: number;
  language: Language;
}

const SurpriseButton: React.FC<SurpriseButtonProps> = ({ onClick, clickCount, language }) => {
  const t = translations[language];
  
  const getButtonText = () => {
    if (clickCount === 0) return t.clickForSurprise;
    if (clickCount < 5) return `${t.keepClicking} (${clickCount}/5)`;
    return t.allSurprises;
  };

  const getButtonEmoji = () => {
    switch (clickCount) {
      case 0: return '🎁';
      case 1: return '✨';
      case 2: return '🐘';
      case 3: return '🎂';
      case 4: return '📸';
      case 5: return '🎆';
      default: return '🎉';
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={clickCount >= 5}
      className={`
        relative px-8 py-4 text-xl font-bold rounded-full shadow-2xl transform transition-all duration-300
        ${clickCount >= 5 
          ? 'bg-gradient-to-r from-purple-500 to-pink-500 cursor-not-allowed opacity-75' 
          : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 hover:scale-110 active:scale-95'
        }
        text-white border-4 border-white/30
      `}
    >
      <div className="flex items-center gap-3">
        <Gift className="w-6 h-6 animate-bounce" />
        <span>{getButtonText()}</span>
        <span className="text-2xl animate-pulse">{getButtonEmoji()}</span>
      </div>
      
      {/* Sparkle effects */}
      <div className="absolute -top-2 -right-2">
        <Sparkles className="w-6 h-6 text-yellow-300 animate-spin" />
      </div>
      <div className="absolute -bottom-2 -left-2">
        <Sparkles className="w-6 h-6 text-yellow-300 animate-spin" style={{ animationDelay: '0.5s' }} />
      </div>
    </button>
  );
};

export default SurpriseButton;