import React, { useState, useEffect } from 'react';

// Mock inicial de comentarios
const initialComments = [
  { id: 1, author: 'CineManiac', text: '¡Esta película va a romper récords! No puedo esperar al estreno.', timestamp: Date.now() - 1000000, weight: 85, reactions: { '🔥': 12, '🤯': 5 } },
  { id: 2, author: 'MarvelFan99', text: 'El tráiler se ve espectacular. ¿Alguien más notó el easter egg en el segundo 45?', timestamp: Date.now() - 14000000, weight: 120, reactions: { '👀': 8, '❤️': 20 } },
  { id: 3, author: 'CasualViewer', text: 'Se ve interesante, compraré mis entradas pronto.', timestamp: Date.now() - 50000, weight: 15, reactions: { '👍': 4 } }
];

const emojis = ['🔥', '❤️', '😂', '🤯', '👀', '👎'];

const Forum = () => {
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState('');
  const [username, setUsername] = useState('');

  // Lógica de Ponderación (Simulada para reflejar el requisito de "cada 5 horas")
  // Incrementamos artificialmente el peso para la demostración basados en antigüedad.
  useEffect(() => {
    const interval = setInterval(() => {
      setComments(prev => 
        [...prev].map(c => ({
          ...c,
          weight: c.weight + Math.floor(Math.random() * 5) // Simula ponderación periódica
        })).sort((a, b) => b.weight - a.weight)
      );
    }, 15000); // Simulamos un lapso de tiempo corto para la demo en lugar de 5h reales

    return () => clearInterval(interval);
  }, []);

  // Ordenar inicialmente
  useEffect(() => {
    setComments(prev => [...prev].sort((a, b) => b.weight - a.weight));
  }, []);

  const handlePostComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment = {
      id: Date.now(),
      author: username || 'Invitado (Anónimo)',
      text: newComment,
      timestamp: Date.now(),
      weight: 0,
      reactions: {}
    };

    setComments(prev => [comment, ...prev].sort((a, b) => b.weight - a.weight));
    setNewComment('');
  };

  const addReaction = (commentId, emoji) => {
    setComments(prev => prev.map(c => {
      if (c.id === commentId) {
        return {
          ...c,
          weight: c.weight + 2, // Las reacciones aumentan el peso (prioridad)
          reactions: {
            ...c.reactions,
            [emoji]: (c.reactions[emoji] || 0) + 1
          }
        };
      }
      return c;
    }).sort((a, b) => b.weight - a.weight));
  };

  return (
    <section className="animate-fade-in" style={{ animationDelay: '0.8s', opacity: 0, padding: '1rem 0', width: '100%' }}>
      <div className="glass-panel" style={{ padding: '2.5rem', borderRadius: '24px' }}>
        <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          💬 Comunidad y Teorías
        </h3>
        
        {/* Formulario de Comentario */}
        <form onSubmit={handlePostComment} style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <input 
                type="text" 
                placeholder="Tu nombre completo" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ flex: 1, minWidth: '200px', padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)', color: 'white', fontFamily: 'inherit' }}
              />
              <button 
                type="button"
                style={{ padding: '1rem 1.5rem', borderRadius: '12px', background: '#1da1f2', color: 'white', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'filter 0.3s' }}
                onMouseOver={(e) => e.currentTarget.style.filter = 'brightness(1.1)'}
                onMouseOut={(e) => e.currentTarget.style.filter = 'none'}
                onClick={() => setUsername('Usuario de Twitter / X')}
              >
                Ingresar con X
              </button>
            </div>
            
            <textarea 
              placeholder="¿Qué te pareció el tráiler? Deja tu teoría o comentario..." 
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows="3"
              style={{ padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)', color: 'white', fontFamily: 'inherit', resize: 'vertical' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                * Los comentarios más relevantes ganan peso y destacan cada 5 horas.
              </span>
              <button type="submit" className="btn-primary" style={{ padding: '0.8rem 2.5rem' }}>Publicar</button>
            </div>
          </div>
        </form>

        {/* Lista de Comentarios */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {comments.map((comment, index) => (
            <div 
              key={comment.id} 
              style={{ 
                padding: '1.8rem', 
                borderRadius: '16px', 
                background: index === 0 ? 'rgba(229, 9, 20, 0.08)' : 'rgba(255,255,255,0.03)',
                border: index === 0 ? '1px solid var(--primary-color)' : '1px solid var(--glass-border)',
                transition: 'all 0.3s ease',
                position: 'relative',
                boxShadow: index === 0 ? '0 10px 30px rgba(229,9,20,0.1)' : 'none'
              }}
            >
              {index === 0 && (
                <span style={{ position: 'absolute', top: '-14px', right: '20px', background: 'var(--primary-color)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', boxShadow: '0 4px 10px rgba(229,9,20,0.4)', color: 'white', zIndex: 2 }}>
                  🔥 Comentario Destacado (Top Peso)
                </span>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
                <strong style={{ fontSize: '1.15rem', color: index === 0 ? '#ff4b2b' : 'white' }}>{comment.author}</strong>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '10px' }}>
                  Peso: {comment.weight} pts
                </span>
              </div>
              <p style={{ marginBottom: '1.5rem', color: '#e5e7eb', lineHeight: 1.6, fontSize: '1.05rem' }}>{comment.text}</p>
              
              {/* Barra de Reacciones */}
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                {Object.entries(comment.reactions).map(([emoji, count]) => (
                  <button 
                    key={emoji}
                    onClick={() => addReaction(comment.id, emoji)}
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', padding: '6px 12px', borderRadius: '20px', color: 'white', display: 'flex', alignItems: 'center', gap: '0.4rem', transition: 'all 0.2s', cursor: 'pointer' }}
                    onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                    onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                  >
                    <span style={{ fontSize: '1.1rem' }}>{emoji}</span> 
                    <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{count}</span>
                  </button>
                ))}
                
                {/* Selector de nuevo emoji */}
                <div style={{ borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: '0.8rem', marginLeft: '0.5rem', display: 'flex', gap: '0.4rem' }}>
                  {emojis.filter(e => !comment.reactions[e]).map(emoji => (
                    <button 
                      key={emoji}
                      onClick={() => addReaction(comment.id, emoji)}
                      style={{ background: 'transparent', border: 'none', fontSize: '1.3rem', opacity: 0.5, transition: 'transform 0.2s, opacity 0.2s', cursor: 'pointer' }}
                      onMouseOver={(e) => { e.currentTarget.style.opacity = 1; e.currentTarget.style.transform = 'scale(1.2)'; }}
                      onMouseOut={(e) => { e.currentTarget.style.opacity = 0.5; e.currentTarget.style.transform = 'scale(1)'; }}
                      title={`Reaccionar con ${emoji}`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Forum;
