import React, { useEffect, useState } from 'react';

interface Firework {
  id: number;
  x: number;
  y: number;
  color: string;
  particles: Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
  }>;
}

const Fireworks: React.FC = () => {
  const [fireworks, setFireworks] = useState<Firework[]>([]);

  useEffect(() => {
    const colors = ['#FF6B35', '#F7931E', '#FFD23F', '#EE4B2B', '#DC143C', '#FF1493', '#9D4EDD'];
    
    const createFirework = (id: number) => ({
      id,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight * 0.6 + 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      particles: Array.from({ length: 12 }, () => ({
        x: 0,
        y: 0,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        life: 1,
      })),
    });

    // Create initial fireworks
    const initialFireworks = Array.from({ length: 5 }, (_, i) => createFirework(i));
    setFireworks(initialFireworks);

    // Animation loop
    const interval = setInterval(() => {
      setFireworks(prev => 
        prev.map(firework => ({
          ...firework,
          particles: firework.particles.map(particle => ({
            ...particle,
            x: particle.x + particle.vx,
            y: particle.y + particle.vy,
            vy: particle.vy + 0.1, // gravity
            life: particle.life - 0.02,
          })).filter(particle => particle.life > 0),
        })).filter(firework => firework.particles.length > 0)
      );
    }, 50);

    // Add new fireworks periodically
    const fireworkInterval = setInterval(() => {
      setFireworks(prev => [
        ...prev,
        createFirework(Date.now()),
      ]);
    }, 800);

    return () => {
      clearInterval(interval);
      clearInterval(fireworkInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {fireworks.map(firework => (
        <div key={firework.id}>
          {firework.particles.map((particle, index) => (
            <div
              key={index}
              className="absolute w-2 h-2 rounded-full"
              style={{
                left: firework.x + particle.x,
                top: firework.y + particle.y,
                backgroundColor: firework.color,
                opacity: particle.life,
                boxShadow: `0 0 6px ${firework.color}`,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default Fireworks;