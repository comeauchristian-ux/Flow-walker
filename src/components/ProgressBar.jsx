export function ProgressBar({ current, total, percent }) {
  return (
    <section className="progress-block" aria-label="Routine progress">
      <div className="progress-meta">
        <span>
          Exercise {Math.min(current, total)} of {total}
        </span>
        <span>{Math.round(percent)}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </section>
  );
}
