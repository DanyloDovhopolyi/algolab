"use client";

import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  incrementStep,
  stopAnimation,
  setCurrentArray,
} from "@/lib/store/slices/algorithm-slice";
import { applyStepToArray } from "@/lib/utils/animation-utils";

export function useAnimation() {
  const dispatch = useAppDispatch();
  const { isPlaying, currentStepIndex, steps, originalArray } = useAppSelector(
    (state) => state.algorithm,
  );
  const { speed } = useAppSelector((state) => state.settings);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const stepIndexRef = useRef(currentStepIndex);
  const stepsLengthRef = useRef(steps.length);

  useEffect(() => {
    stepIndexRef.current = currentStepIndex;
    stepsLengthRef.current = steps.length;
  }, [currentStepIndex, steps.length]);

  useEffect(() => {
    if (steps.length > 0 && originalArray.length > 0) {
      const updatedArray = applyStepToArray(
        originalArray,
        steps[currentStepIndex],
        steps,
        currentStepIndex,
      );
      dispatch(setCurrentArray(updatedArray));
    }
  }, [currentStepIndex, steps, originalArray, dispatch]);

  useEffect(() => {
    if (isPlaying && steps.length > 0) {
      intervalRef.current = setInterval(() => {
        if (stepIndexRef.current < stepsLengthRef.current - 1) {
          dispatch(incrementStep());
        } else {
          dispatch(stopAnimation());
        }
      }, speed);

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      };
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
  }, [isPlaying, steps.length, speed, dispatch]);
}
