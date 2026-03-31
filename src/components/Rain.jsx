import React, { useMemo } from 'react';

export default function Rain() {
  const drops = useMemo(() => {
    return Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 0.6 + Math.random() * 0.8,
      height: 15 + Math.random() * 30,
      opacity: 0.15 + Math.random() * 0.3,
    }));
  }, []);

  return (
    <div className="rain-container" aria-hidden="true">
      {drops.map((drop) => (
        <div
          key={drop.id}
          className="raindrop"
          style={{
            left: `${drop.left}%`,
            height: `${drop.height}px`,
            animationDelay: `${drop.delay}s`,
            animationDuration: `${drop.duration}s`,
            opacity: drop.opacity,
          }}
        />
      ))}
    </div>
  );
}
