import React, { useState } from 'react';
import { Instagram, Send, Smile } from 'lucide-react';
import EmojiPicker from 'emoji-picker-react';

export default function CommunitySection() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState([
    { id: 1, name: "carlos_cine", text: "¡El tráiler está increíble! No puedo esperar al estreno. 🔥🎥", avatar: "https://i.pravatar.cc/150?u=carlos" },
    { id: 2, name: "ana.movies", text: "La escena del minuto 1:12 me dejó sin palabras. ¿Con quién irán a verla?", avatar: "https://i.pravatar.cc/150?u=ana" },
    { id: 3, name: "david_fan", text: "Ya aparté mi entrada el mismo día que salen los boletos 🎟️", avatar: "https://i.pravatar.cc/150?u=david" }
  ]);

  const onEmojiClick = (emojiObject) => {
    setNewComment(prev => prev + emojiObject.emoji);
  };

  const handleSend = () => {
    if(!newComment.trim()) return;
    setComments([{
      id: Date.now(),
      name: "josevaron_ig",
      text: newComment,
      avatar: "https://i.pravatar.cc/150?u=jose"
    }, ...comments]);
    setNewComment("");
    setShowEmojiPicker(false);
  };

  return (
    <section className="community-section">
      <h2 className="section-title">Comunidad</h2>
      
      <div className="community-grid">
        {/* Destacados (Rotate every 5 hours logic simulated) */}
        <div className="panel highlight-panel">
          <div className="highlight-badge">⭐️ Destacado del Turno (Giro en 5hs)</div>
          
          <div className="comment-card" style={{ background: 'rgba(243, 195, 0, 0.1)', border: '1px solid rgba(243, 195, 0, 0.3)'}}>
            <div className="comment-header">
              <div className="avatar">
                <img src="https://i.pravatar.cc/150?u=maria" alt="Maria" />
              </div>
              <div className="user-info">
                <h4>maria_estrellas</h4>
                <p>Hace 2 horas</p>
              </div>
            </div>
            <p className="comment-text">
              Definitivamente la mejor película del año. Necesito saber qué va a pasar al final del tráiler cuando la cámara gira 🤯 ¡Qué actuación!
            </p>
            <button className="share-btn">
              <Instagram size={20} /> Compartir en Stories
            </button>
          </div>
          
          <p style={{fontSize: '0.85rem', color: '#888', textAlign: 'center', marginTop: '1rem'}}>
            Nuestro sistema modera y destaca los mejores comentarios cada 5 horas. ¡Participa para ser el próximo!
          </p>
        </div>

        {/* Feed Normal */}
        <div className="panel">
          <h3 style={{marginBottom: '1.5rem'}}>Comentarios Recientes</h3>
          
          <div className="post-area" style={{marginBottom: '2rem'}}>
            {!isLoggedIn ? (
              <button className="login-ig-btn" onClick={() => setIsLoggedIn(true)}>
                <Instagram size={24} /> Continuar con Instagram para participar
              </button>
            ) : (
              <div className="chat-input-wrapper">
                <textarea 
                  placeholder="¿Qué te pareció el tráiler? Escribe aquí..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                />
                
                {showEmojiPicker && (
                  <div style={{position: 'absolute', zIndex: 100, bottom: '60px', left: '10px'}}>
                    <div style={{position: 'fixed', top: 0, left: 0, right: 0, bottom: 0}} onClick={() => setShowEmojiPicker(false)} />
                    <div style={{position: 'relative', boxShadow: '0 10px 40px rgba(0,0,0,0.8)'}}>
                      <EmojiPicker onEmojiClick={onEmojiClick} theme="dark" />
                    </div>
                  </div>
                )}
                
                <div className="chat-actions">
                  <button className="emoji-btn" onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
                    <Smile size={24} />
                  </button>
                  <button className="send-btn" onClick={handleSend}>
                    Publicar <Send size={16} style={{marginLeft: '5px'}}/>
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="comments-feed">
            {comments.map(c => (
              <div key={c.id} className="comment-card">
                <div className="comment-header">
                  <div className="avatar" style={{background: '#333', padding: '1px'}}>
                    <img src={c.avatar} alt={c.name} />
                  </div>
                  <div className="user-info">
                    <h4>{c.name}</h4>
                    <p>Recién</p>
                  </div>
                </div>
                <p className="comment-text">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
