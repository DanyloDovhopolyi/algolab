"use client";

import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  playAnimation,
  pauseAnimation,
  stopAnimation,
  resetAnimation,
  incrementStep,
  decrementStep,
} from "@/lib/store/slices/algorithm-slice";
import { Button } from "@/components/ui";

export function PlaybackControls() {
  const dispatch = useAppDispatch();
  const { isPlaying, isPaused, currentStepIndex, steps } = useAppSelector(
    (state) => state.algorithm
  );

  const canPlay = steps.length > 0 && !isPlaying;
  const canPause = isPlaying && !isPaused;
  const canReset = steps.length > 0;
  const canStepForward = currentStepIndex < steps.length - 1;
  const canStepBackward = currentStepIndex > 0;

  const handlePlay = () => {
    dispatch(playAnimation());
  };

  const handlePause = () => {
    dispatch(pauseAnimation());
  };

  const handleStop = () => {
    dispatch(stopAnimation());
  };

  const handleReset = () => {
    dispatch(resetAnimation());
  };

  const handleStepForward = () => {
    dispatch(incrementStep());
  };

  const handleStepBackward = () => {
    dispatch(decrementStep());
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 flex-wrap">
        <Button
          onClick={handlePlay}
          disabled={!canPlay}
          variant="success"
          aria-label="Play animation"
        >
          ▶ Play
        </Button>
        <Button
          onClick={handlePause}
          disabled={!canPause}
          variant="warning"
          aria-label="Pause animation"
        >
          ⏸ Pause
        </Button>
        <Button
          onClick={handleStop}
          disabled={!isPlaying && !isPaused}
          variant="danger"
          aria-label="Stop animation"
        >
          ⏹ Stop
        </Button>
        <Button
          onClick={handleReset}
          disabled={!canReset}
          variant="secondary"
          aria-label="Reset animation"
        >
          ↻ Reset
        </Button>
      </div>
      <div className="flex items-center gap-2">
        <Button
          onClick={handleStepBackward}
          disabled={!canStepBackward}
          variant="primary"
          aria-label="Step backward"
        >
          ◀ Step Back
        </Button>
        <Button
          onClick={handleStepForward}
          disabled={!canStepForward}
          variant="primary"
          aria-label="Step forward"
        >
          Step Forward ▶
        </Button>
      </div>
      {steps.length > 0 && (
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Step {currentStepIndex + 1} of {steps.length}
        </div>
      )}
    </div>
  );
}
