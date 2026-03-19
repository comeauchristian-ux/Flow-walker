import { useEffect, useMemo, useRef, useState } from 'react';

function getRoutineDuration(blocks) {
  return blocks.reduce((total, block) => total + block.duration, 0);
}

export function useRoutinePlayer(routine) {
  const blocks = routine?.blocks ?? [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingTime, setRemainingTime] = useState(blocks[0]?.duration ?? 0);
  const [status, setStatus] = useState('idle');
  const [isComplete, setIsComplete] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    setCurrentIndex(0);
    setRemainingTime(blocks[0]?.duration ?? 0);
    setStatus('idle');
    setIsComplete(false);
  }, [routine, blocks]);

  useEffect(() => {
    if (status !== 'running' || isComplete) {
      return undefined;
    }

    intervalRef.current = window.setInterval(() => {
      setRemainingTime((time) => {
        if (time <= 1) {
          window.clearInterval(intervalRef.current);
          setCurrentIndex((index) => {
            const nextIndex = index + 1;

            if (nextIndex >= blocks.length) {
              setStatus('completed');
              setIsComplete(true);
              return index;
            }

            setRemainingTime(blocks[nextIndex].duration);
            return nextIndex;
          });

          return 0;
        }

        return time - 1;
      });
    }, 1000);

    return () => {
      window.clearInterval(intervalRef.current);
    };
  }, [blocks, isComplete, status]);

  const currentBlock = blocks[currentIndex] ?? null;
  const nextBlock = blocks[currentIndex + 1] ?? null;

  const totalDuration = useMemo(() => getRoutineDuration(blocks), [blocks]);
  const elapsedBeforeCurrent = useMemo(
    () => blocks.slice(0, currentIndex).reduce((total, block) => total + block.duration, 0),
    [blocks, currentIndex]
  );
  const elapsedTime = currentBlock
    ? elapsedBeforeCurrent + (currentBlock.duration - remainingTime)
    : totalDuration;
  const progressPercent = totalDuration > 0 ? Math.min((elapsedTime / totalDuration) * 100, 100) : 0;

  const start = () => {
    if (!currentBlock) {
      return;
    }

    setStatus('running');
    if (remainingTime <= 0) {
      setRemainingTime(currentBlock.duration);
    }
  };

  const pause = () => {
    setStatus('paused');
    window.clearInterval(intervalRef.current);
  };

  const resume = () => {
    if (!currentBlock || isComplete) {
      return;
    }

    setStatus('running');
  };

  const skip = () => {
    if (!currentBlock) {
      return;
    }

    if (currentIndex >= blocks.length - 1) {
      setStatus('completed');
      setIsComplete(true);
      setRemainingTime(0);
      return;
    }

    const nextIndex = currentIndex + 1;
    setCurrentIndex(nextIndex);
    setRemainingTime(blocks[nextIndex].duration);
  };

  const previous = () => {
    if (!currentBlock) {
      return;
    }

    if (remainingTime < currentBlock.duration - 3) {
      setRemainingTime(currentBlock.duration);
      return;
    }

    const previousIndex = Math.max(currentIndex - 1, 0);
    setCurrentIndex(previousIndex);
    setRemainingTime(blocks[previousIndex].duration);
    setIsComplete(false);
    if (status === 'completed') {
      setStatus('paused');
    }
  };

  const restart = () => {
    window.clearInterval(intervalRef.current);
    setCurrentIndex(0);
    setRemainingTime(blocks[0]?.duration ?? 0);
    setStatus('idle');
    setIsComplete(false);
  };

  return {
    currentBlock,
    nextBlock,
    currentIndex,
    totalBlocks: blocks.length,
    remainingTime,
    status,
    isComplete,
    progressPercent,
    start,
    pause,
    resume,
    skip,
    previous,
    restart,
  };
}
