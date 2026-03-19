import { ControlBar } from './ControlBar.jsx';
import { ProgressBar } from './ProgressBar.jsx';
import { ExerciseIllustration } from './ExerciseIllustration.jsx';

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

function renderBlockLabel(block) {
  if (!block) {
    return 'Complete';
  }

  return block.side ? `${block.name} · ${block.side}` : block.name;
}

export function PlayerScreen({ routine, player, onChooseAnother }) {
  const {
    currentBlock,
    nextBlock,
    currentIndex,
    totalBlocks,
    remainingTime,
    progressPercent,
    status,
    start,
    pause,
    resume,
    previous,
    skip,
    restart,
  } = player;

  const primaryAction =
    status === 'running'
      ? { label: 'Pause', onClick: pause }
      : status === 'paused'
        ? { label: 'Resume', onClick: resume }
        : { label: 'Start', onClick: start };

  return (
    <main className="app-shell">
      <section className="panel player-panel">
        <div className="player-header">
          <div>
            <p className="eyebrow">{routine.name}</p>
            <h1>{renderBlockLabel(currentBlock)}</h1>
          </div>
          <button type="button" className="ghost-button" onClick={onChooseAnother}>
            Change routine
          </button>
        </div>

        <ProgressBar
          current={currentIndex + 1}
          total={totalBlocks}
          percent={progressPercent}
        />

        {currentBlock && (
          <ExerciseIllustration 
            exerciseName={currentBlock.name}
            status={status}
          />
        )}

        <div className="timer-card">
          <div className="timer-value">{formatTime(remainingTime)}</div>
          <p className="timer-status">
            {status === 'running' ? 'In progress' : status === 'paused' ? 'Paused' : 'Ready to begin'}
          </p>
        </div>

        <div className="detail-grid">
          <article className="detail-card">
            <span className="detail-label">Cue</span>
            <p>{currentBlock?.cue}</p>
          </article>
          <article className="detail-card">
            <span className="detail-label">Next</span>
            <p>{nextBlock ? renderBlockLabel(nextBlock) : 'Finish and recover.'}</p>
          </article>
        </div>

        <ControlBar
          primaryAction={primaryAction}
          onPrevious={previous}
          onSkip={skip}
          onRestart={restart}
          disablePrevious={currentIndex === 0 && currentBlock && remainingTime === currentBlock.duration}
        />
      </section>
    </main>
  );
}
