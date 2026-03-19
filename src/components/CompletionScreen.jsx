export function CompletionScreen({ routine, onRestartRoutine, onChooseAnother }) {
  return (
    <main className="app-shell">
      <section className="panel completion-panel">
        <p className="eyebrow">Routine Complete</p>
        <h1>{routine.name} finished.</h1>
        <p className="hero-copy">
          Take a few easy breaths. You can run it again or choose a different sequence.
        </p>

        <div className="completion-actions">
          <button type="button" className="primary-button" onClick={onRestartRoutine}>
            Restart routine
          </button>
          <button type="button" className="secondary-button" onClick={onChooseAnother}>
            Choose another
          </button>
        </div>
      </section>
    </main>
  );
}
