// src/components/NoteCard.jsx
import React from 'react';
import { formatDate, highlightText } from '../utils/noteUtils';
import './styles/NoteCard.css';

const NoteCard = ({ note, onEdit, onDelete, onTogglePin, searchTerm }) => {
  const getMoodEmoji = (mood) => {
    const moodEmojis = {
      happy: '😊',
      sad: '😢',
      stressed: '😰',
      angry: '😠',
      chill: '😌',
      motivated: '💪',
      grateful: '🙏',
      confused: '🤔',
      neutral: '😐'
    };
    return moodEmojis[mood] || '😐';
  };

  const getMoodColor = (mood) => {
    const moodColors = {
      happy: '#B7E5BA',
      sad: '#89CFF0',
      stressed: '#FFB347',
      angry: '#FF6B6B',
      chill: '#98D8C8',
      motivated: '#FFD700',
      grateful: '#DDA0DD',
      confused: '#C4A3BF',
      neutral: '#D3D3D3'
    };
    return moodColors[mood] || '#D3D3D3';
  };

  const createMarkup = (text) => {
    return { __html: highlightText(text, searchTerm) };
  };

  return (
    <div className={`note-card neu-raised ${note.isPinned ? 'pinned' : ''}`}>
      {note.isPinned && (
        <div className="pin-badge">
          📌 Pinned
        </div>
      )}
      
      <div className="note-header">
        <h3
          className="note-title"
          dangerouslySetInnerHTML={createMarkup(note.title)}
        />
        <button
          className="pin-button"
          onClick={(e) => {
            e.stopPropagation();
            onTogglePin(note.id);
          }}
          aria-label={note.isPinned ? 'Unpin note' : 'Pin note'}
        >
          {note.isPinned ? '📌' : '📍'}
        </button>
      </div>

      <div className="note-metadata">
        <div
          className="mood-indicator"
          style={{ background: getMoodColor(note.mood) }}
        >
          <span className="mood-emoji">{getMoodEmoji(note.mood)}</span>
          <span className="mood-text">{note.mood}</span>
        </div>
        <span className="note-date">{formatDate(note.timestamp)}</span>
      </div>

      <p
        className="note-summary"
        dangerouslySetInnerHTML={createMarkup(note.summary)}
      />

      {note.tags && note.tags.length > 0 && (
        <div className="note-tags">
          {note.tags.map((tag, index) => (
            <span
              key={index}
              className="tag"
              dangerouslySetInnerHTML={createMarkup(tag)}
            />
          ))}
        </div>
      )}

      <div className="note-actions">
        <button 
          className="action-button edit-button neu-flat"
          onClick={() => onEdit(note)}
        >
          ✏️ Edit
        </button>
        <button 
          className="action-button delete-button neu-flat"
          onClick={() => onDelete(note.id)}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default NoteCard;
