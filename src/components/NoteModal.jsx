// src/components/NoteModal.jsx
import React, { useState, useEffect } from 'react';
import './styles/NoteModal.css';

const NoteModal = ({ isOpen, note, onSave, onClose }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      setContent(note.content || '');
    } else {
      setTitle('');
      setContent('');
    }
  }, [note, isOpen]);

  const handleSave = () => {
    if (!title.trim() && !content.trim()) {
      alert('Please enter a title or content for your note.');
      return;
    }

    onSave({
      ...note,
      title: title.trim() || 'Untitled Note',
      content: content.trim(),
    });

    setTitle('');
    setContent('');
  };

  const handleCancel = () => {
    setTitle('');
    setContent('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleCancel}>
      <div
        className="modal-container neu-raised"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 className="modal-title">
            {note ? 'Edit Note' : 'Create New Note'}
          </h2>
          <button
            className="modal-close"
            onClick={handleCancel}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label htmlFor="note-title" className="form-label">Title</label>
            <input
              id="note-title"
              type="text"
              className="form-input neu-inset"
              placeholder="Enter note title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="note-content" className="form-label">Content</label>
            <textarea
              id="note-content"
              className="form-textarea neu-inset"
              placeholder="Write your note here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={12}
            />
          </div>

          <div className="ai-info">
            <span className="ai-badge">🤖 AI Powered</span>
            <span className="ai-text">
              Summary, tags, and mood will be auto-generated
            </span>
          </div>
        </div>

        <div className="modal-footer">
          <button
            className="modal-button cancel-button neu-flat"
            onClick={handleCancel}
          >
            Cancel
          </button>
          <button
            className="modal-button save-button neu-flat"
            onClick={handleSave}
          >
            {note ? 'Update Note' : 'Create Note'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteModal;
