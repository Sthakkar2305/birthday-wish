import React from "react";
import { Heart, Star } from "lucide-react";
import image from "../../public/WhatsApp Image 2025-08-22 at 09.38.03_2f8efe52.jpg";

const PhotoUpload: React.FC = () => {
  return (
    <div className="animate-slide-up">
      <div className="bg-gradient-to-r from-pink-200 to-purple-200 rounded-3xl p-8 shadow-2xl border-4 border-pink-300 max-w-lg mx-auto">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-purple-800 mb-6">
            📸 Our Beautiful Sister
          </h3>

          <div className="relative mb-6">
            
            <div className="w-64 h-64 mx-auto rounded-2xl border-4 border-gold bg-gradient-to-br from-yellow-100 to-orange-100 overflow-hidden shadow-2xl">
              <img
                src={image}
                alt="Brinda Didi"
                className="w-full h-full object-contain" // Changed from object-cover to object-contain
              />
            </div>
            {/* Animated Ganpati Blessing on Image */}
            <div className="absolute -top-3 -left-3 text-5xl animate-bounce">
              🐘
            </div>
            <div className="absolute -top-2 -right-3 text-4xl animate-pulse">
              🙏
            </div>
            <div className="absolute -bottom-3 -left-3 text-3xl animate-spin-slow">
              ✨
            </div>
            <div
              className="absolute -bottom-2 -right-3 text-4xl animate-bounce"
              style={{ animationDelay: "0.5s" }}
            >
              🌟
            </div>
            {/* Divine Aura Effects */}
            <div className="absolute inset-0 rounded-2xl border-2 border-yellow-400 animate-ping opacity-20"></div>
            <div className="absolute inset-1 rounded-2xl border-2 border-orange-400 animate-pulse opacity-30"></div>
            {/* Floating Blessings */}
            <div className="absolute top-1/4 -left-8 text-2xl animate-float">
              🕉️
            </div>
            <div
              className="absolute top-1/3 -right-8 text-2xl animate-float"
              style={{ animationDelay: "1s" }}
            >
              🪔
            </div>
            <div
              className="absolute bottom-1/4 -left-8 text-2xl animate-float"
              style={{ animationDelay: "2s" }}
            >
              🌺
            </div>
            <div
              className="absolute bottom-1/3 -right-8 text-2xl animate-float"
              style={{ animationDelay: "3s" }}
            >
              🙏
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-xl p-4 mb-4">
            <p className="text-lg font-semibold text-orange-800">
              "Ganpati Bappa's blessings shine upon you always"
            </p>
          </div>

          <div className="flex justify-center gap-2">
            <Heart className="text-red-500 w-6 h-6 animate-pulse" />
            <Star className="text-yellow-500 w-6 h-6 animate-spin-slow" />
            <span className="text-purple-700 font-bold text-lg">
              Blessed Sister!
            </span>
            <Star className="text-yellow-500 w-6 h-6 animate-spin-slow" />
            <Heart className="text-red-500 w-6 h-6 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoUpload;
