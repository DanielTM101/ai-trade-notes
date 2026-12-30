const OPTIONS = ['All', 'Bullish', 'Bearish', 'Neutral'];

export default function NoteFilter({ value, counts, onChange }) {
  return (
    <div>
      <label>
        Sentiment:{' '}
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          {OPTIONS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <small style={{ marginLeft: 12 }}>
        {counts.map((c) => `${c.sentiment}: ${c.total}`).join(' | ')}
      </small>
    </div>
  );
}
