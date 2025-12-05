// src/App.jsx
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import SearchBar from './components/Searchbar';
import NoteCard from './components/NoteCard';
import NoteModal from './components/NoteModal';
import Sidebar from './components/Sidebar';
import {
  createNote,
  updateNoteMetadata,
  exportAsJSON,
  exportAsTXT,
  sortNotes,
  filterNotes
} from './utils/noteUtils';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [theme, setTheme] = useState('light');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  // Load notes from localStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem('smartNotes');
    if (savedNotes) {
      try {
        const parsed = JSON.parse(savedNotes);
        setNotes(parsed);
      } catch (error) {
        console.error('Error loading notes:', error);
      }
    }

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
  }, []);

  // Save notes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('smartNotes', JSON.stringify(notes));
  }, [notes]);

  // Filter and sort notes whenever notes, searchTerm, or sortBy changes
  useEffect(() => {
    let result = filterNotes(notes, searchTerm);
    result = sortNotes(result, sortBy);
    setFilteredNotes(result);
  }, [notes, searchTerm, sortBy]);

  const handleAddNote = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const handleEditNote = (note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleSaveNote = (noteData) => {
    if (editingNote) {
      // Update existing note
      const updatedNote = updateNoteMetadata({
        ...editingNote,
        title: noteData.title,
        content: noteData.content
      });
      setNotes(notes.map(n => n.id === editingNote.id ? updatedNote : n));
    } else {
      // Create new note
      const newNote = createNote(noteData.title, noteData.content);
      setNotes([newNote, ...notes]);
    }
    setIsModalOpen(false);
    setEditingNote(null);
  };

  const handleDeleteNote = (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setNotes(notes.filter(note => note.id !== id));
    }
  };

  const handleTogglePin = (id) => {
    setNotes(notes.map(note => 
      note.id === id ? { ...note, isPinned: !note.isPinned } : note
    ));
  };

  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const handleExportJSON = () => {
    if (notes.length === 0) {
      alert('No notes to export!');
      return;
    }
    exportAsJSON(notes);
  };

  const handleExportTXT = () => {
    if (notes.length === 0) {
      alert('No notes to export!');
      return;
    }
    exportAsTXT(notes);
  };

  const handleImport = (importedNotes) => {
    if (!Array.isArray(importedNotes)) {
      alert('Invalid file format. Please import a valid JSON array of notes.');
      return;
    }
    
    const validNotes = importedNotes.filter(note => 
      note && typeof note === 'object' && note.title && note.content
    );
    
    if (validNotes.length === 0) {
      alert('No valid notes found in the imported file.');
      return;
    }
    
    if (window.confirm(`Import ${validNotes.length} note(s)? This will add to your existing notes.`)) {
      setNotes([...notes, ...validNotes]);
      alert(`Successfully imported ${validNotes.length} note(s)!`);
    }
  };

  const pinnedCount = notes.filter(n => n.isPinned).length;

  return (
    <div className="app-container">
      <Header />
      
      <main className="main-content">
        <Sidebar
          theme={theme}
          onThemeToggle={handleThemeToggle}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onExportJSON={handleExportJSON}
          onExportTXT={handleExportTXT}
          onImport={handleImport}
        />

        <div className="content-wrapper">
          <div className="controls-section">
            <button className="add-note-button" onClick={handleAddNote}>
              <span className="add-note-icon">➕</span>
              Create New Note
            </button>
            
            <SearchBar 
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />

            {notes.length > 0 && (
              <div className="stats-bar">
                <div className="stat-item">
                  <span className="stat-icon">📊</span>
                  <span>Total Notes: <span className="stat-value">{notes.length}</span></span>
                </div>
                <div className="stat-item">
                  <span className="stat-icon">📌</span>
                  <span>Pinned: <span className="stat-value">{pinnedCount}</span></span>
                </div>
                {searchTerm && (
                  <div className="stat-item">
                    <span className="stat-icon">🔍</span>
                    <span>Found: <span className="stat-value">{filteredNotes.length}</span></span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="notes-grid">
            {filteredNotes.length > 0 ? (
              filteredNotes.map(note => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onEdit={handleEditNote}
                  onDelete={handleDeleteNote}
                  onTogglePin={handleTogglePin}
                  searchTerm={searchTerm}
                />
              ))
            ) : notes.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <h3 className="empty-title">No notes yet</h3>
                <p className="empty-text">Create your first note to get started!</p>
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">🔍</div>
                <h3 className="empty-title">No notes found</h3>
                <p className="empty-text">Try a different search term</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />

      <NoteModal
        isOpen={isModalOpen}
        note={editingNote}
        onSave={handleSaveNote}
        onClose={() => {
          setIsModalOpen(false);
          setEditingNote(null);
        }}
      />
    </div>
  );
}

export default App;
