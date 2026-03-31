import React from 'react';
import Rain from './components/Rain';
import Countdown from './components/Countdown';
import NotesBox from './components/NotesBox';

function App() {
  return (
    <>
      {/* Background image */}
      <div className="hero-bg">
        <img src="/hero-bg.png" alt="Llueve sobre Babel - fondo cinematográfico" />
      </div>

      {/* Rain effect */}
      <Rain />

      {/* Hero section */}
      <section className="hero" id="hero">
        <div className="hero-content">
          <span className="movie-tag">Próximamente en cines</span>

          <h1 className="movie-title">
            <span className="word-llueve">Llueve</span>
            <span className="word-sobre">sobre</span>
            <span className="word-babel">Babel</span>
          </h1>

          <p className="movie-subtitle">
            Cuando las palabras se pierden, solo queda la lluvia. 
            Una historia que trascenderá fronteras.
          </p>

          {/* Countdown */}
          <Countdown />

          {/* Premiere date */}
          <div className="premiere-date">
            <div className="premiere-date-text">
              <span className="premiere-date-icon">📅</span>
              16 de abril de 2026
            </div>
          </div>

          {/* CTA */}
          <div className="cta-section">
            <a href="#info" className="btn-cta">
              🎬 Descubrir más
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <div className="scroll-indicator-inner">
            <div className="scroll-mouse"></div>
            <span>Scroll</span>
          </div>
        </div>
      </section>

      {/* Info section */}
      <section className="info-section" id="info">
        <div className="info-container">
          <div className="info-header">
            <h2>Una película que <span className="highlight">cambiará todo</span></h2>
            <p>Sumérgete en el universo de Babel, donde la comunicación se fragmenta y la lluvia es el único lenguaje universal.</p>
          </div>

          <div className="info-grid">
            <div className="info-card" id="card-historia">
              <span className="info-card-icon">🌧️</span>
              <h3>La Historia</h3>
              <p>En un mundo donde la comunicación se ha roto, una lluvia misteriosa comienza a caer sobre la torre de Babel. Solo quienes escuchen su mensaje podrán salvar a la humanidad.</p>
            </div>

            <div className="info-card" id="card-estreno">
              <span className="info-card-icon">🎬</span>
              <h3>Estreno Mundial</h3>
              <p>El 16 de abril de 2026 en todas las salas de cine. Una experiencia cinematográfica inmersiva que no puedes perderte en la gran pantalla.</p>
            </div>

            <div className="info-card" id="card-experiencia">
              <span className="info-card-icon">✨</span>
              <h3>La Experiencia</h3>
              <p>Sonido envolvente, fotografía de otro mundo y una banda sonora que te erizará la piel. Prepárate para sentir cada gota.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Notes */}
      <NotesBox />

      {/* Footer */}
      <footer className="footer" id="footer">
        <p className="footer-text">
          © 2026 <span className="footer-brand">Llueve sobre Babel</span>. Todos los derechos reservados.
        </p>
      </footer>
    </>
  );
}

export default App;
