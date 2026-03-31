import React, { useState, useEffect } from 'react';

const TARGET_DATE = new Date('2026-04-16T00:00:00-05:00');

function calculateTimeLeft() {
  const now = new Date();
  const diff = TARGET_DATE - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isExpired: false,
  };
}

function CountdownCard({ value, label }) {
  return (
    <div className="countdown-card" id={`countdown-${label}`}>
      <div className="countdown-number">
        {String(value).padStart(2, '0')}
      </div>
      <div className="countdown-unit">{label}</div>
    </div>
  );
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (timeLeft.isExpired) {
    return (
      <div className="countdown-section" id="countdown">
        <div className="countdown-label">🎬 ¡Ya disponible!</div>
      </div>
    );
  }

  return (
    <div className="countdown-section" id="countdown">
      <div className="countdown-label">Faltan</div>
      <div className="countdown-grid">
        <CountdownCard value={timeLeft.days} label="Días" />
        <span className="countdown-separator">:</span>
        <CountdownCard value={timeLeft.hours} label="Horas" />
        <span className="countdown-separator">:</span>
        <CountdownCard value={timeLeft.minutes} label="Minutos" />
        <span className="countdown-separator">:</span>
        <CountdownCard value={timeLeft.seconds} label="Segundos" />
      </div>
    </div>
  );
}
