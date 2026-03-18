import type { ArrayElement, AnimationStep } from "@/lib/types";
import { AnimationStepType } from "@/lib/types";

export function bubbleSort(array: ArrayElement[]): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...array];
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({
        type: AnimationStepType.Compare,
        indices: [j, j + 1],
        description: `Comparing ${arr[j].value} and ${arr[j + 1].value}`,
      });

      if (arr[j].value > arr[j + 1].value) {
        steps.push({
          type: AnimationStepType.Swap,
          indices: [j, j + 1],
          description: `Swapping ${arr[j].value} and ${arr[j + 1].value}`,
        });
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }

    steps.push({
      type: AnimationStepType.Sorted,
      indices: [n - i - 1],
      description: `Element at index ${n - i - 1} is in correct position`,
    });
  }

  steps.push({
    type: AnimationStepType.Sorted,
    indices: [0],
    description: "Array is fully sorted",
  });

  return steps;
}
