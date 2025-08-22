import React from 'react';

const FloatingDiyas: React.FC = () => {
  const diyas = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 90 + 5}%`,
    animationDelay: `${Math.random() * 5}s`,
    size: Math.random() * 20 + 25,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {diyas.map(diya => (
        <div
          key={diya.id}
          className="absolute animate-float"
          style={{
            left: diya.left,
            top: `${Math.random() * 80 + 10}%`,
            animationDelay: diya.animationDelay,
            fontSize: `${diya.size}px`,
          }}
        >
          🪔
        </div>
      ))}
    </div>
  );
};

export default FloatingDiyas;