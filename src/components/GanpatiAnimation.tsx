import React from "react";
import image1 from "../../public/WhatsApp Image 2025-08-22 at 09.38.03_2f8efe52.jpg";
import image2 from "../../public/WhatsApp Image 2025-08-22 at 09.56.33_0834e2e4.jpg";

const GanpatiAnimation: React.FC = () => {
  return (
    <div className="animate-slide-up">
      <div className="bg-gradient-to-r from-orange-200 to-yellow-200 rounded-3xl p-8 shadow-2xl border-4 border-orange-300 max-w-lg mx-auto">
        <div className="text-center">
          {/* Static Sister Image with Ganpati Blessing Animation */}
          <div className="relative mb-6">
            
            <div className="w-48 h-48 mx-auto rounded-full border-4 border-gold bg-gradient-to-br from-yellow-100 to-orange-100 overflow-hidden shadow-2xl">
              <img
                src={image2}
                alt="Brinda Didi"
                className="w-full h-full object-contain" // Changed from object-cover to object-contain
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
            <div
              className="absolute -bottom-4 -left-2 text-4xl animate-bounce"
              style={{ animationDelay: "0.5s" }}
            >
              🌟
            </div>
            {/* Blessing Aura Effect */}
            <div className="absolute inset-0 rounded-full border-4 border-yellow-400 animate-ping opacity-30"></div>
            <div className="absolute inset-2 rounded-full border-2 border-orange-400 animate-pulse opacity-50"></div>
          </div>

          <div className="flex justify-center gap-2 mb-4">
            <span
              className="text-4xl animate-bounce"
              style={{ animationDelay: "0.1s" }}
            >
              🎈
            </span>
            <span
              className="text-4xl animate-bounce"
              style={{ animationDelay: "0.2s" }}
            >
              🎈
            </span>
            <span
              className="text-4xl animate-bounce"
              style={{ animationDelay: "0.3s" }}
            >
              🎈
            </span>
          </div>
          <h3 className="text-2xl font-bold text-orange-800 mb-2">
            Ganpati Bappa Morya! 🙏
          </h3>
          <p className="text-lg text-orange-700">
            Blessed with divine love and protection
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <span className="text-2xl animate-spin-slow">🌟</span>
            <span className="text-2xl animate-pulse">✨</span>
            <span className="text-2xl animate-spin-slow">🌟</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GanpatiAnimation;
