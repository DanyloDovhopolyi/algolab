import type { ArrayElement, AnimationStep } from "@/lib/types";
import { AnimationStepType } from "@/lib/types";

export function insertionSort(array: ArrayElement[]): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...array];
  const n = arr.length;

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    steps.push({
      type: AnimationStepType.Highlight,
      indices: [i],
      description: `Selecting element ${key.value} at index ${i}`,
    });

    while (j >= 0 && arr[j].value > key.value) {
      steps.push({
        type: AnimationStepType.Compare,
        indices: [j, j + 1],
        description: `Comparing ${arr[j].value} and ${key.value}`,
      });

      steps.push({
        type: AnimationStepType.Swap,
        indices: [j, j + 1],
        description: `Moving ${arr[j].value} to the right`,
      });

      arr[j + 1] = arr[j];
      j = j - 1;
    }

    arr[j + 1] = key;

    if (j + 1 !== i) {
      steps.push({
        type: AnimationStepType.Highlight,
        indices: [j + 1],
        description: `Placing ${key.value} at index ${j + 1}`,
      });
    }
  }

  for (let i = 0; i < n; i++) {
    steps.push({
      type: AnimationStepType.Sorted,
      indices: [i],
      description: `Element at index ${i} is in correct position`,
    });
  }

  return steps;
}
