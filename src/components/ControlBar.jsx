export function ControlBar({
  primaryAction,
  onPrevious,
  onSkip,
  onRestart,
  disablePrevious,
}) {
  return (
    <div className="controls">
      <button type="button" className="secondary-button" onClick={onPrevious} disabled={disablePrevious}>
        Previous
      </button>
      <button type="button" className="primary-button" onClick={primaryAction.onClick}>
        {primaryAction.label}
      </button>
      <button type="button" className="secondary-button" onClick={onSkip}>
        Skip
      </button>
      <button type="button" className="secondary-button" onClick={onRestart}>
        Restart
      </button>
    </div>
  );
}
