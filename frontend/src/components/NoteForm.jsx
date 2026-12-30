import { useState } from 'react';
import { box, field } from '../styles.js';

// onSubmit returns true when the note was saved
export default function NoteForm({ onSubmit }) {
  const [title, setTitle] = useState('');
  const [rawContent, setRawContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const saved = await onSubmit({ title, rawContent });
    if (saved) {
      setTitle('');
      setRawContent('');
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} style={box}>
      <input style={field} placeholder="Title" required maxLength={150}
        value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea style={field} rows={5} required minLength={10}
        placeholder="Paste a market note or client email"
        value={rawContent} onChange={(e) => setRawContent(e.target.value)} />
      <button type="submit" disabled={loading}>
        {loading ? 'Analysing...' : 'Analyse note'}
      </button>
    </form>
  );
}
