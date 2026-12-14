/** A section's head block: the heading, with at most one line beside or beneath it. */
export function SectionHead({ title, text, split = false, children }) {
  return (
    <div className={`head${split ? ' head--split' : ''}`}>
      <h2>{title}</h2>
      {(text || children) && (
        <div className="head-side">
          {text && <p className="lead">{text}</p>}
          {children}
        </div>
      )}
    </div>
  );
}

/** Tabs that move with the arrow keys. */
export function Tabs({ label, items, value, onChange, idBase }) {
  const onKeyDown = (e) => {
    const i = items.findIndex((t) => t.id === value);
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = items[(i + step + items.length) % items.length];
    onChange(next.id);
    document.getElementById(`${idBase}-tab-${next.id}`)?.focus();
  };
  return (
    <div className="seg" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
      {items.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          id={`${idBase}-tab-${t.id}`}
          aria-selected={value === t.id}
          aria-controls={`${idBase}-panel-${t.id}`}
          tabIndex={value === t.id ? 0 : -1}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
