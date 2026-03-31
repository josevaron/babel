import React from 'react';

const Hero = () => {
  return (
    <section className="animate-fade-in" style={{ animationDelay: '0.6s', opacity: 0, marginTop: '1rem', width: '100%' }}>
      <div 
        className="glass-panel" 
        style={{ 
          position: 'relative', 
          overflow: 'hidden', 
          padding: '0', 
          borderRadius: '24px', 
          boxShadow: '0 20px 40px rgba(0,0,0,0.5)', 
          aspectRatio: '16/9', 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center' 
        }}
      >
        
        {/* Contenedor del Iframe para el video de fondo */}
        <iframe 
          width="100%" 
          height="100%" 
          src="https://www.youtube.com/embed/TcMBFSGVi1c?autoplay=1&mute=1&loop=1&playlist=TcMBFSGVi1c&controls=0&showinfo=0&rel=0" 
          title="Movie Trailer" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        ></iframe>
        
        {/* Overlay gradient para asegurar la legibilidad del texto */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to top, rgba(15, 17, 21, 0.95) 0%, rgba(15, 17, 21, 0.3) 50%, rgba(15, 17, 21, 0.7) 100%)', pointerEvents: 'none' }}></div>
        
        {/* Contenido interactivo sobre el tráiler */}
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%', paddingBottom: '3rem' }}>
          <span style={{ background: 'var(--primary-color)', color: 'white', padding: '0.4rem 1rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem', alignSelf: 'center' }}>
            Tráiler Oficial Exclusivo
          </span>
          
          <h2 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', textShadow: '0 4px 20px rgba(0,0,0,0.8)', margin: '0 0 1rem 0' }}>
            El Fin del Multiverso
          </h2>
          
          <p style={{ maxWidth: '650px', margin: '0 auto 2rem auto', fontSize: '1.2rem', color: '#e5e7eb', textShadow: '0 2px 10px rgba(0,0,0,0.8)', fontWeight: '400' }}>
            La realidad tal como la conocemos ha comenzado a colapsar. Acompaña a los héroes en su batalla definitiva. Sé uno de los primeros en presenciar el evento de la década.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary" style={{ pointerEvents: 'auto' }}>
              🌟 Reservar Entradas VIP
            </button>
            <button 
              className="btn-primary" 
              style={{ 
                background: 'rgba(255,255,255,0.05)', 
                backdropFilter: 'blur(10px)', 
                border: '1px solid rgba(255,255,255,0.2)', 
                color: 'white', 
                pointerEvents: 'auto',
                boxShadow: 'none'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
              }}
            >
              Ver Sinopsis Completa
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
