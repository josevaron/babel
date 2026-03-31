import React from 'react';
import Countdown from './Countdown';

export default function HeroTrailer() {
  return (
    <section className="hero-container">
      <div className="hero-overlay"></div>
      
      <div className="hero-content">
        <h2 className="hero-subtitle">Gran Estreno en Cines</h2>
        <h1 className="hero-title">El Despertar</h1>
        
        <Countdown />

        <div className="video-wrapper">
          <iframe 
            src="https://www.youtube.com/embed/eGOknpFOQpw?autoplay=1&mute=1&loop=1&playlist=eGOknpFOQpw" 
            title="Trailer Oficial"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen>
          </iframe>
        </div>
      </div>
    </section>
  );
}
