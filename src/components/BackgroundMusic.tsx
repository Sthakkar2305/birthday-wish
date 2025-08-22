// BackgroundMusic.tsx
import React, { useEffect, useRef } from 'react';

interface BackgroundMusicProps {
  enabled: boolean;
}

const BackgroundMusic: React.FC<BackgroundMusicProps> = ({ enabled }) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (enabled) {
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
    }
  }, [enabled]);

  return (
    <audio
      ref={audioRef}
      loop
      preload="auto"
      className="hidden"
    >
      {/* Add your birthday music file here */}
      <source src="/birthday-music.mp3" type="audio/mpeg" />
      <source src="/birthday-music.ogg" type="audio/ogg" />
      Your browser does not support the audio element.
    </audio>
  );
};

export default BackgroundMusic;