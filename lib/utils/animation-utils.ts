import { resetArrayStates } from "./array-utils";
import type { AnimationStep, ArrayElement } from "@/lib/types";
import { AnimationStepType } from "@/lib/types";

export function applyStepToArray(
  array: ArrayElement[],
  step: AnimationStep,
  allSteps: AnimationStep[],
  currentStepIndex: number
): ArrayElement[] {
  const newArray = resetArrayStates([...array]);

  for (let i = 0; i <= currentStepIndex; i++) {
    const stepToApply = allSteps[i];
    if (!stepToApply) continue;

    switch (stepToApply.type) {
      case AnimationStepType.Compare:
        stepToApply.indices.forEach((index) => {
          if (newArray[index]) {
            newArray[index].isComparing = true;
          }
        });
        break;

      case AnimationStepType.Swap:
        if (stepToApply.indices.length === 2) {
          const [i, j] = stepToApply.indices;
          if (newArray[i] && newArray[j]) {
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
            newArray[i].isActive = true;
            newArray[j].isActive = true;
          }
        } else if (stepToApply.indices.length === 1) {
          const index = stepToApply.indices[0];
          if (newArray[index]) {
            newArray[index].isActive = true;
          }
        }
        break;

      case AnimationStepType.Highlight:
        stepToApply.indices.forEach((index) => {
          if (newArray[index]) {
            newArray[index].isActive = true;
          }
        });
        break;

      case AnimationStepType.Sorted:
        stepToApply.indices.forEach((index) => {
          if (newArray[index]) {
            newArray[index].isSorted = true;
            newArray[index].isComparing = false;
            newArray[index].isActive = false;
          }
        });
        break;

      case AnimationStepType.Pivot:
        stepToApply.indices.forEach((index) => {
          if (newArray[index]) {
            newArray[index].isPivot = true;
          }
        });
        break;
    }
  }

  return newArray;
}

export function getInitialArrayFromSteps(
  originalArray: ArrayElement[],
  steps: AnimationStep[]
): ArrayElement[] {
  const array = [...originalArray];

  for (const step of steps) {
    if (step.type === AnimationStepType.Swap && step.indices.length === 2) {
      const [i, j] = step.indices;
      if (array[i] && array[j]) {
        [array[i], array[j]] = [array[j], array[i]];
      }
    }
  }

  return array;
}
