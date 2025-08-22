import React, { useState, useEffect } from 'react';
import { Sparkles, Heart, Gift, Star, Music, Volume2, VolumeX } from 'lucide-react';
import LanguageSwitch from './components/LanguageSwitch';
import SurpriseButton from './components/SurpriseButton';
import Confetti from './components/Confetti';
import GanpatiAnimation from './components/GanpatiAnimation';
import PhotoUpload from './components/PhotoUpload';
import Fireworks from './components/Fireworks';
import FloatingDiyas from './components/FloatingDiyas';
import BackgroundMusic from './components/BackgroundMusic';
import { translations } from './utils/translations';

type Language = 'en' | 'hi' | 'gu';

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [clickCount, setClickCount] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showGanpati, setShowGanpati] = useState(false);
  const [showPhoto, setShowPhoto] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(false);

  const t = translations[language];

  const handleSurpriseClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);

    switch (newCount) {
      case 1:
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
        break;
      case 2:
        setShowGanpati(true);
        break;
      case 4:
        setShowPhoto(true);
        break;
      case 5:
        setShowFireworks(true);
        setTimeout(() => setShowFireworks(false), 5000);
        break;
    }
  };

  const resetSurprises = () => {
    setClickCount(0);
    setShowConfetti(false);
    setShowGanpati(false);
    setShowPhoto(false);
    setShowFireworks(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-red-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full border-4 border-orange-400 animate-spin-slow"></div>
        <div className="absolute top-32 right-20 w-24 h-24 rounded-full border-4 border-red-400 animate-pulse"></div>
        <div className="absolute bottom-20 left-32 w-40 h-40 rounded-full border-4 border-yellow-400 animate-bounce-slow"></div>
        <div className="absolute bottom-32 right-10 w-28 h-28 rounded-full border-4 border-orange-400 animate-spin-slow"></div>
      </div>

      {/* Floating Elements */}
      <FloatingDiyas />
      
      {/* Sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Sparkles
            key={i}
            className={`absolute text-yellow-400 animate-twinkle`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              fontSize: `${Math.random() * 10 + 15}px`
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header className="relative z-10 p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Star className="text-orange-500 w-8 h-8 animate-spin-slow" />
          <h1 className="text-2xl font-bold text-orange-800">Ganpati Blessings</h1>
        </div>
        
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMusicEnabled(!musicEnabled)}
            className="p-2 rounded-full bg-orange-200 hover:bg-orange-300 transition-colors"
          >
            {musicEnabled ? <Volume2 className="w-5 h-5 text-orange-700" /> : <VolumeX className="w-5 h-5 text-orange-700" />}
          </button>
          <LanguageSwitch language={language} onLanguageChange={setLanguage} />
        </div>
      </header>

      {/* Background Music */}
      <BackgroundMusic enabled={musicEnabled} />

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-100px)] px-4">
        {/* Welcome Message */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-4 border-orange-200 max-w-2xl mx-auto">
            <div className="flex justify-center mb-4">
              <div className="text-6xl animate-bounce">🐘</div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-yellow-600 bg-clip-text text-transparent mb-4">
              {t.happyBirthday}
            </h1>
            <h2 className="text-3xl md:text-4xl font-semibold text-orange-800 mb-4">
              Brinda Didi! 🎂
            </h2>
            <p className="text-lg text-orange-700 font-medium">
              {t.ganpatiBlessings}
            </p>
          </div>
        </div>

        {/* Surprise Messages */}
        {clickCount >= 1 && (
          <div className="mb-6 animate-slide-up">
            <div className="bg-gradient-to-r from-orange-200 to-yellow-200 rounded-3xl p-8 shadow-2xl border-4 border-orange-300 max-w-lg mx-auto">
              <div className="text-center">
                {/* Sister Image with Ganpati Blessing Animation */}
                <div className="relative mb-6">
                  <div className="w-48 h-48 mx-auto rounded-full border-4 border-gold bg-gradient-to-br from-yellow-100 to-orange-100 overflow-hidden shadow-2xl">
                    <img 
                      src="https://i.pinimg.com/736x/39/cd/06/39cd069cdf6dab09f826b73a53788cb0.jpg" 
                      alt="Brinda Didi" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Animated Ganpati Blessing */}
                  <div className="absolute -top-4 -right-4 text-6xl animate-bounce">
                    🐘
                  </div>
                  <div className="absolute -top-2 -left-4 text-4xl animate-pulse">
                    🙏
                  </div>
                  <div className="absolute -bottom-2 -right-2 text-3xl animate-spin-slow">
                    ✨
                  </div>
                  <div className="absolute -bottom-4 -left-2 text-4xl animate-bounce" style={{ animationDelay: '0.5s' }}>
                    🌟
                  </div>
                  
                  {/* Blessing Aura Effect */}
                  <div className="absolute inset-0 rounded-full border-4 border-yellow-400 animate-ping opacity-30"></div>
                  <div className="absolute inset-2 rounded-full border-2 border-orange-400 animate-pulse opacity-50"></div>
                </div>
                
                <p className="text-xl font-semibold text-orange-800 mb-4">
                  {t.blessedMessage}
                </p>
                <div className="flex justify-center gap-2">
                  <span className="text-2xl animate-spin-slow">🌟</span>
                  <span className="text-2xl animate-pulse">✨</span>
                  <span className="text-2xl animate-spin-slow">🌟</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {clickCount >= 2 && showGanpati && (
          <div className="mb-6">
            <GanpatiAnimation />
          </div>
        )}

        {clickCount >= 3 && (
          <div className="mb-6 animate-slide-up">
            <div className="bg-gradient-to-r from-red-200 to-pink-200 rounded-3xl p-8 shadow-2xl border-4 border-red-300 max-w-4xl">
              <h3 className="text-2xl font-bold text-red-800 text-center mb-4">
                {t.birthdayWishes}
              </h3>
              <div className="space-y-6">
                <div className="bg-white/70 rounded-2xl p-6 border-2 border-red-300">
                  <h4 className="text-xl font-bold text-red-800 mb-3">💕 English</h4>
                  <p className="text-lg text-red-700 leading-relaxed">
                    "My dearest Brinda Didi, on this special day, I want you to know how blessed I feel to have you as my sister. You've been my guiding light, my protector, and my best friend. Your love has shaped who I am today. May Ganpati Bappa shower you with endless happiness, good health, and all the success your heart desires. You deserve all the beautiful things in this world. Happy Birthday, my beloved sister! 🎂✨"
                  </p>
                </div>
                
                <div className="bg-white/70 rounded-2xl p-6 border-2 border-red-300">
                  <h4 className="text-xl font-bold text-red-800 mb-3">💕 हिंदी</h4>
                  <p className="text-lg text-red-700 leading-relaxed">
                    "मेरी प्यारी दीदी, आज के इस खुशी के दिन मैं आपको बताना चाहता हूं कि आप मेरे लिए कितनी खास हैं। आपने हमेशा मेरा साथ दिया है, मुझे सही राह दिखाई है। आपका प्यार और स्नेह मेरी जिंदगी की सबसे बड़ी खुशी है। गणपति बप्पा आपको हमेशा खुश रखें, आपकी सभी मनोकामनाएं पूरी करें। आप हमेशा मुस्कराती रहें और सफलता आपके कदम चूमती रहे। जन्मदिन मुबारक हो मेरी सबसे अच्छी बहन! 🎉❤️"
                  </p>
                </div>
                
                <div className="bg-white/70 rounded-2xl p-6 border-2 border-red-300">
                  <h4 className="text-xl font-bold text-red-800 mb-3">💕 ગુજરાતી</h4>
                  <p className="text-lg text-red-700 leading-relaxed">
                    "મારી વહાલી દીદી, આજના આ ખુશીના દિવસે હું તમને કહેવા માંગુ છું કે તમે મારા જીવનમાં કેટલી મહત્વની છો. તમે હંમેશા મારી સાથે ઊભા રહ્યા છો, મને સાચો રસ્તો બતાવ્યો છે. તમારો પ્રેમ અને સ્નેહ મારા જીવનની સૌથી મોટી ખુશી છે. ગણપતિ બાપ્પા તમને હંમેશા ખુશ રાખે, તમારી બધી ઇચ્છાઓ પૂરી કરે. તમે હંમેશા હસતા રહો અને સફળતા તમારા પગ ચુંબન કરતી રહે. જન્મદિવસની હાર્દિક શુભકામનાઓ મારી સૌથી સારી બહેન! 🎊💖"
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {clickCount >= 4 && showPhoto && (
          <div className="mb-6">
            <PhotoUpload />
          </div>
        )}

        {clickCount >= 5 && (
          <div className="mb-6 animate-slide-up">
            <div className="bg-gradient-to-r from-purple-200 to-pink-200 rounded-2xl p-8 shadow-lg border-2 border-purple-300">
              <p className="text-2xl font-bold text-purple-800 text-center">
                {t.finalMessage}
              </p>
              <div className="flex justify-center mt-4 space-x-2">
                <Heart className="text-red-500 w-8 h-8 animate-pulse" />
                <span className="text-4xl">🎂</span>
                <Heart className="text-red-500 w-8 h-8 animate-pulse" />
              </div>
            </div>
          </div>
        )}

        {/* Surprise Button */}
        <SurpriseButton 
          onClick={handleSurpriseClick} 
          clickCount={clickCount}
          language={language}
        />

        {/* Reset Button */}
        {clickCount >= 5 && (
          <button
            onClick={resetSurprises}
            className="mt-6 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            {t.celebrateAgain || 'Celebrate Again! 🎉'}
          </button>
        )}
      </main>

      {/* Animations */}
      {showConfetti && <Confetti />}
      {showFireworks && <Fireworks />}

      {/* Footer */}
      <footer className="relative z-10 text-center p-4 text-orange-700">
        <p className="flex items-center justify-center gap-2">
          Made with <Heart className="text-red-500 w-4 h-4 animate-pulse" /> for Brinda Didi
        </p>
      </footer>
    </div>
  );
}

export default App;