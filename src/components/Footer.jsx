import React, { useState } from 'react';

const Footer = () => {
  const [shared, setShared] = useState(false);

  const handleShare = (platform) => {
    // Simula compartir en redes sociales y enlazar la cuenta
    setTimeout(() => {
      setShared(true);
      // Simulación de ventana de conexión social
      window.open(`https://${platform}.com/share?text=No+puedo+esperar+al+estreno+del+año`, '_blank', 'width=600,height=400');
    }, 400);
  };

  return (
    <footer className="animate-fade-in" style={{ animationDelay: '1s', opacity: 0, marginTop: '2rem', padding: '4rem 0 2rem 0', borderTop: '1px solid var(--glass-border)', background: 'linear-gradient(to bottom, rgba(15,17,21,1) 0%, rgba(0,0,0,1) 100%)', textAlign: 'center' }}>
      <div className="container">
        <h4 style={{ fontSize: '1.8rem', marginBottom: '1rem', background: 'linear-gradient(135deg, #fff, #9ca3af)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Únete a la Resistencia
        </h4>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '550px', margin: '0 auto 2.5rem auto', lineHeight: '1.6' }}>
          Conecta tus cuentas sociales para desbloquear recompensas exclusivas, avatares especiales en el foro y acceso temprano a contenido detrás de escena.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {['Twitter', 'Instagram', 'TikTok', 'Discord'].map(platform => (
            <button
              key={platform}
              onClick={() => handleShare(platform.toLowerCase())}
              style={{
                padding: '0.8rem 1.8rem',
                borderRadius: '50px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--glass-border)',
                color: 'white',
                fontWeight: '600',
                transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.95rem'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = 'var(--primary-color)';
                e.currentTarget.style.borderColor = 'var(--primary-color)';
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(229,9,20,0.4)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.borderColor = 'var(--glass-border)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Conectar {platform}
            </button>
          ))}
        </div>

        {shared && (
          <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem 2.5rem', display: 'inline-block', marginBottom: '3rem', border: '1px solid #10b981', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '16px' }}>
            <h5 style={{ color: '#10b981', marginBottom: '0.5rem', fontSize: '1.3rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <span>🎉</span> ¡Conexión Exitosa!
            </h5>
            <p style={{ color: '#e5e7eb', fontSize: '0.95rem' }}>Has desbloqueado el badge "Fundador" en la comunidad.</p>
          </div>
        )}

        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <span>© 2026 Multiverse Studios. Todos los derechos reservados.</span>
          <span style={{ opacity: 0.6 }}>Experiencia inmersiva elaborada con React y UI Premium.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
