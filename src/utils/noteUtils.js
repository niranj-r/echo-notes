// Utility functions for Smart Notes Pro App

// Generate a simple summary (first 100 chars or first sentence)
export const generateSummary = (content) => {
  if (!content) return "Empty note";
  
  const firstSentence = content.split(/[.!?]/)[0];
  if (firstSentence.length > 100) {
    return firstSentence.substring(0, 100) + "...";
  }
  return firstSentence || content.substring(0, 100) + "...";
};

// Extract tags from content (most frequent meaningful words)
export const generateTags = (content) => {
  if (!content) return [];
  
  // Common words to exclude
  const stopWords = new Set([
    'the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'or', 'but', 'in', 'with',
    'to', 'for', 'of', 'as', 'by', 'that', 'this', 'it', 'from', 'be', 'are', 'was',
    'were', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
    'should', 'may', 'might', 'can', 'i', 'you', 'he', 'she', 'they', 'we', 'my', 'your'
  ]);
  
  // Extract words, filter, and count frequency
  const words = content.toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 3 && !stopWords.has(word));
  
  const frequency = {};
  words.forEach(word => {
    frequency[word] = (frequency[word] || 0) + 1;
  });
  
  // Get top 5 most frequent words
  const sortedWords = Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([word]) => word);
  
  return sortedWords.length > 0 ? sortedWords : ['general'];
};

// Detect mood based on keywords
export const detectMood = (content) => {
  if (!content) return 'neutral';
  
  const lowerContent = content.toLowerCase();
  
  const moodKeywords = {
    happy: ['happy', 'joy', 'excited', 'great', 'amazing', 'wonderful', 'awesome', 'love', 'perfect', 'excellent', 'fantastic', 'delighted', 'cheerful', 'pleased'],
    sad: ['sad', 'unhappy', 'depressed', 'down', 'upset', 'crying', 'tears', 'disappointed', 'lonely', 'heartbroken', 'miserable', 'gloomy'],
    stressed: ['stress', 'anxious', 'worried', 'nervous', 'overwhelmed', 'pressure', 'deadline', 'panic', 'tense', 'frantic', 'busy', 'rush'],
    angry: ['angry', 'mad', 'furious', 'annoyed', 'frustrated', 'irritated', 'rage', 'hate', 'outraged'],
    chill: ['chill', 'relaxed', 'calm', 'peaceful', 'zen', 'tranquil', 'serene', 'easy', 'casual', 'laid-back'],
    motivated: ['motivated', 'inspired', 'determined', 'ambitious', 'driven', 'goal', 'achieve', 'success', 'productive', 'focus'],
    grateful: ['grateful', 'thankful', 'blessed', 'appreciate', 'gratitude', 'lucky', 'fortunate'],
    confused: ['confused', 'unsure', 'uncertain', 'puzzled', 'lost', 'unclear', 'perplexed']
  };
  
  let maxScore = 0;
  let detectedMood = 'neutral';
  
  for (const [mood, keywords] of Object.entries(moodKeywords)) {
    const score = keywords.reduce((acc, keyword) => {
      const regex = new RegExp(`\\b${keyword}\\w*\\b`, 'gi');
      const matches = lowerContent.match(regex);
      return acc + (matches ? matches.length : 0);
    }, 0);
    
    if (score > maxScore) {
      maxScore = score;
      detectedMood = mood;
    }
  }
  
  return detectedMood;
};

// Highlight search terms in text
export const highlightText = (text, searchTerm) => {
  if (!searchTerm || !text) return text;
  
  const regex = new RegExp(`(${searchTerm})`, 'gi');
  return text.replace(regex, '<span class="highlight">$1</span>');
};

// Generate unique ID
export const generateId = () => {
  return Date.now() + Math.random().toString(36).substr(2, 9);
};

// Format date
export const formatDate = (timestamp) => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) {
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    if (diffHours === 0) {
      const diffMinutes = Math.floor(diffTime / (1000 * 60));
      return diffMinutes <= 1 ? 'Just now' : `${diffMinutes} minutes ago`;
    }
    return diffHours === 1 ? '1 hour ago' : `${diffHours} hours ago`;
  } else if (diffDays === 1) {
    return 'Yesterday';
  } else if (diffDays < 7) {
    return `${diffDays} days ago`;
  } else {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  }
};

// Create note object with AI metadata
export const createNote = (title, content) => {
  return {
    id: generateId(),
    title: title || 'Untitled Note',
    content: content || '',
    timestamp: Date.now(),
    isPinned: false,
    summary: generateSummary(content),
    tags: generateTags(content),
    mood: detectMood(content)
  };
};

// Update note with new AI metadata
export const updateNoteMetadata = (note) => {
  return {
    ...note,
    summary: generateSummary(note.content),
    tags: generateTags(note.content),
    mood: detectMood(note.content),
    timestamp: Date.now()
  };
};

// Export notes as JSON
export const exportAsJSON = (notes) => {
  const dataStr = JSON.stringify(notes, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `smart-notes-${Date.now()}.json`;
  link.click();
  URL.revokeObjectURL(url);
};

// Export notes as TXT
export const exportAsTXT = (notes) => {
  let txtContent = 'SMART NOTES PRO - EXPORT\n';
  txtContent += '='.repeat(50) + '\n\n';
  
  notes.forEach((note, index) => {
    txtContent += `Note ${index + 1}: ${note.title}\n`;
    txtContent += `Date: ${new Date(note.timestamp).toLocaleString()}\n`;
    txtContent += `Mood: ${note.mood}\n`;
    txtContent += `Tags: ${note.tags.join(', ')}\n`;
    txtContent += `Summary: ${note.summary}\n`;
    txtContent += `${'─'.repeat(50)}\n`;
    txtContent += `${note.content}\n\n`;
    txtContent += `${'='.repeat(50)}\n\n`;
  });
  
  const dataBlob = new Blob([txtContent], { type: 'text/plain' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `smart-notes-${Date.now()}.txt`;
  link.click();
  URL.revokeObjectURL(url);
};

// Sort notes
export const sortNotes = (notes, sortBy) => {
  const sorted = [...notes];
  
  // Separate pinned and unpinned notes
  const pinned = sorted.filter(note => note.isPinned);
  const unpinned = sorted.filter(note => !note.isPinned);
  
  // Sort each group
  const sortFn = sortBy === 'newest' 
    ? (a, b) => b.timestamp - a.timestamp
    : (a, b) => a.timestamp - b.timestamp;
  
  pinned.sort(sortFn);
  unpinned.sort(sortFn);
  
  // Return pinned notes first, then unpinned
  return [...pinned, ...unpinned];
};

// Filter notes by search term
export const filterNotes = (notes, searchTerm) => {
  if (!searchTerm) return notes;
  
  const term = searchTerm.toLowerCase();
  return notes.filter(note => 
    note.title.toLowerCase().includes(term) ||
    note.content.toLowerCase().includes(term) ||
    note.tags.some(tag => tag.toLowerCase().includes(term)) ||
    note.mood.toLowerCase().includes(term)
  );
};
