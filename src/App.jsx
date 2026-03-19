import { useMemo, useState } from 'react';
import { routines } from './data/routines.js';
import { useRoutinePlayer } from './hooks/useRoutinePlayer.js';
import { CompletionScreen } from './components/CompletionScreen.jsx';
import { PlayerScreen } from './components/PlayerScreen.jsx';
import { RoutineSelection } from './components/RoutineSelection.jsx';

export default function App() {
  const [selectedRoutineId, setSelectedRoutineId] = useState(null);

  const selectedRoutine = useMemo(
    () => routines.find((routine) => routine.id === selectedRoutineId) ?? null,
    [selectedRoutineId]
  );

  const player = useRoutinePlayer(selectedRoutine);

  if (!selectedRoutine) {
    return (
      <RoutineSelection
        routines={routines}
        onSelectRoutine={setSelectedRoutineId}
      />
    );
  }

  if (player.isComplete) {
    return (
      <CompletionScreen
        routine={selectedRoutine}
        onRestartRoutine={player.restart}
        onChooseAnother={() => setSelectedRoutineId(null)}
      />
    );
  }

  return (
    <PlayerScreen
      routine={selectedRoutine}
      player={player}
      onChooseAnother={() => setSelectedRoutineId(null)}
    />
  );
}
