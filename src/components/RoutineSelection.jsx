function formatDuration(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function RoutineSelection({ routines, onSelectRoutine }) {
  return (
    <main className="app-shell">
      <section className="panel hero-panel">
        <p className="eyebrow">Guided Mobility Player</p>
        <h1>Choose a routine and move through it one calm rep at a time.</h1>
        <p className="hero-copy">
          Built for short mobility sessions, warmups, and decompression. Pick a routine to begin.
        </p>
      </section>

      <section className="routine-grid">
        {routines.map((routine) => {
          const totalDuration = routine.blocks.reduce((sum, block) => sum + block.duration, 0);

          return (
            <button
              key={routine.id}
              type="button"
              className="panel routine-card"
              onClick={() => onSelectRoutine(routine.id)}
            >
              <span className="routine-meta">{routine.blocks.length} blocks</span>
              <h2>{routine.name}</h2>
              <p>{formatDuration(totalDuration)} total time</p>
            </button>
          );
        })}
      </section>
    </main>
  );
}
