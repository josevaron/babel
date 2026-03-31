import React, { useState, useEffect, useRef } from 'react';

const MAX_NOTES = 20;

function formatTime(date) {
  return date.toLocaleString('es-ES', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function NotesBox() {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem('babel-notes');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [input, setInput] = useState('');
  const [isExpanded, setIsExpanded] = useState(true);
  const listRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('babel-notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [notes]);

  const addNote = () => {
    const text = input.trim();
    if (!text) return;
    const newNote = {
      id: Date.now(),
      text,
      time: new Date().toISOString(),
    };
    setNotes((prev) => [...prev.slice(-(MAX_NOTES - 1)), newNote]);
    setInput('');
  };

  const removeNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const clearAll = () => {
    setNotes([]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      addNote();
    }
  };

  return (
    <div className="notes-section" id="notes">
      <div className="notes-container">
        {/* Header */}
        <button
          className="notes-header"
          onClick={() => setIsExpanded(!isExpanded)}
          id="notes-toggle"
        >
          <div className="notes-header-left">
            <span className="notes-icon">📝</span>
            <h3 className="notes-title">Notas</h3>
            {notes.length > 0 && (
              <span className="notes-badge">{notes.length}</span>
            )}
          </div>
          <span className={`notes-chevron ${isExpanded ? 'open' : ''}`}>
            ‹
          </span>
        </button>

        {/* Body */}
        {isExpanded && (
          <div className="notes-body">
            {/* Notes list */}
            {notes.length === 0 ? (
              <div className="notes-empty">
                <span className="notes-empty-icon">💭</span>
                <p>No hay notas todavía.</p>
                <p className="notes-empty-hint">
                  Escribe tu primera nota abajo
                </p>
              </div>
            ) : (
              <ul className="notes-list" ref={listRef}>
                {notes.map((note) => (
                  <li key={note.id} className="note-item">
                    <div className="note-content">
                      <p className="note-text">{note.text}</p>
                      <span className="note-time">
                        {formatTime(new Date(note.time))}
                      </span>
                    </div>
                    <button
                      className="note-delete"
                      onClick={() => removeNote(note.id)}
                      aria-label="Eliminar nota"
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {/* Input area */}
            <div className="notes-input-area">
              <textarea
                className="notes-input"
                id="notes-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Escribe una nota..."
                rows={2}
                maxLength={300}
              />
              <div className="notes-actions">
                <span className="notes-char-count">
                  {input.length}/300
                </span>
                <div className="notes-buttons">
                  {notes.length > 0 && (
                    <button
                      className="notes-btn-clear"
                      onClick={clearAll}
                      id="notes-clear"
                    >
                      Limpiar todo
                    </button>
                  )}
                  <button
                    className="notes-btn-add"
                    onClick={addNote}
                    disabled={!input.trim()}
                    id="notes-add"
                  >
                    Agregar ✦
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
