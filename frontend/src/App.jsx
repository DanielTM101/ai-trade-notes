import { useEffect, useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import './App.css';

const apiBase = import.meta.env.VITE_API_BASE_URL;

export default function App() {
  const {
    isAuthenticated,
    isLoading,
    user,
    loginWithRedirect,
    logout,
    getAccessTokenSilently,
  } = useAuth0();

  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [loadingNotes, setLoadingNotes] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) return;

    (async () => {
      try {
        setLoadingNotes(true);
        setError('');
        const token = await getAccessTokenSilently();
        const res = await fetch(`${apiBase}/api/v1/notes`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error(`API returned ${res.status}`);
        setNotes(await res.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoadingNotes(false);
      }
    })();
  }, [isAuthenticated, getAccessTokenSilently]);

  const handleCreateNote = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      setSubmitting(true);
      setError('');
      const token = await getAccessTokenSilently();
      const res = await fetch(`${apiBase}/api/v1/notes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
        title: title.trim() || 'Untitled note',
        rawContent: content.trim(),
      }),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Failed to save note (${res.status})`);
      }
      const created = await res.json();
      setNotes((prev) => [created, ...prev]);
      setTitle('');
      setContent('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteNote = async (id) => {
    if (id == null) return;

    try {
      setDeletingId(id);
      setError('');
      const token = await getAccessTokenSilently();
      const res = await fetch(`${apiBase}/api/v1/notes/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok && res.status !== 204) {
        throw new Error(`Failed to delete note (${res.status})`);
      }
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="page-centre">
        <div className="spinner" />
        <p className="muted">Loading your workspace…</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="page-centre">
        <div className="auth-card">
          <div className="brand-badge">TN</div>
          <h1>AI Trade Notes</h1>
          <p className="subtitle">
            Capture market research, trade ideas, and post-trade reflections—summarised automatically.
          </p>
          <div className="auth-actions">
            <button
              className="btn btn-primary"
              onClick={() => loginWithRedirect()}
            >
              Log in
            </button>
            <button
              className="btn btn-secondary"
              onClick={() =>
                loginWithRedirect({ authorizationParams: { screen_hint: 'signup' } })
              }
            >
              Create account
            </button>
          </div>
          <p className="footnote">Secured by Auth0 · Local API dev environment</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-brand">
          <div className="brand-badge small">TN</div>
          <span>AI Trade Notes</span>
        </div>
        <div className="topbar-user">
          <span className="muted">{user?.email || user?.name}</span>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
          >
            Log out
          </button>
        </div>
      </header>

      <main className="container">
        {error && <div className="alert-error">{error}</div>}

        <section className="panel">
          <h2>New trade note</h2>
          <form onSubmit={handleCreateNote} className="note-form">
            <input
              type="text"
              placeholder="Title (e.g. AAPL earnings reaction)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              rows="4"
              placeholder="Write your thesis, entry/exit levels, or research notes…"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
            <div className="form-footer">
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Saving…' : 'Save & summarise'}
              </button>
            </div>
          </form>
        </section>

        <section className="notes-section">
          <h2>Your notes ({notes.length})</h2>
          {loadingNotes ? (
            <div className="empty-state">
              <p>Loading notes…</p>
            </div>
          ) : notes.length === 0 ? (
            <div className="empty-state">
              <p>No notes yet. Add your first trade or research note above.</p>
            </div>
          ) : (
            <div className="notes-grid">
              {notes.map((note, idx) => (
                <article key={note.id ?? idx} className="note-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                    <h3 style={{ margin: 0 }}>{note.title || 'Untitled note'}</h3>
                    {note.id != null && (
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleDeleteNote(note.id)}
                        disabled={deletingId === note.id}
                      >
                        {deletingId === note.id ? 'Deleting…' : 'Delete'}
                      </button>
                    )}
                  </div>
                  {(note.aiSummary || note.summary) && (
  <p className="note-summary">
    {note.aiSummary ?? note.summary}
  </p>
)}

{(note.sentiment || note.detectedTickers) && (
  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
    {note.sentiment && (
      <span style={{ fontSize: '0.78rem', padding: '0.2rem 0.55rem', borderRadius: '999px', background: 'rgba(59, 130, 246, 0.15)', color: '#93c5fd', border: '1px solid rgba(59, 130, 246, 0.35)' }}>
        {note.sentiment}
      </span>
    )}
    {note.detectedTickers && (
      <span style={{ fontSize: '0.78rem', padding: '0.2rem 0.55rem', borderRadius: '999px', background: 'rgba(148, 163, 184, 0.12)', color: '#cbd5e1', border: '1px solid rgba(148, 163, 184, 0.25)' }}>
        {Array.isArray(note.detectedTickers) ? note.detectedTickers.join(', ') : note.detectedTickers}
      </span>
    )}
  </div>
)}

<p className="note-content">{note.rawContent ?? note.content ?? note.rawText}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}