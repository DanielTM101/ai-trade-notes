import { box, COLOURS } from '../styles.js';

export default function NoteCard({ note, onDelete }) {
  return (
    <article style={{ ...box, marginTop: 12 }}>
      <h3 style={{ marginTop: 0 }}>{note.title}</h3>
      <strong style={{ color: COLOURS[note.sentiment] }}>{note.sentiment}</strong>
      <p>{note.aiSummary}</p>
      <small>
        Tickers: {note.detectedTickers} | {new Date(note.createdAtUtc).toLocaleString()}
      </small>
      <div>
        <button type="button" onClick={() => onDelete(note.id)}>Delete</button>
      </div>
    </article>
  );
}
