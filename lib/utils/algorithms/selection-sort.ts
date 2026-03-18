import type { ArrayElement, AnimationStep } from "@/lib/types";
import { AnimationStepType } from "@/lib/types";

export function selectionSort(array: ArrayElement[]): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...array];
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;

    steps.push({
      type: AnimationStepType.Highlight,
      indices: [i],
      description: `Starting search for minimum from index ${i}`,
    });

    for (let j = i + 1; j < n; j++) {
      steps.push({
        type: AnimationStepType.Compare,
        indices: [minIndex, j],
        description: `Comparing ${arr[minIndex].value} and ${arr[j].value}`,
      });

      if (arr[j].value < arr[minIndex].value) {
        minIndex = j;
        steps.push({
          type: AnimationStepType.Highlight,
          indices: [minIndex],
          description: `New minimum found: ${arr[minIndex].value} at index ${minIndex}`,
        });
      }
    }

    if (minIndex !== i) {
      steps.push({
        type: AnimationStepType.Swap,
        indices: [i, minIndex],
        description: `Swapping ${arr[i].value} and ${arr[minIndex].value}`,
      });

      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }

    steps.push({
      type: AnimationStepType.Sorted,
      indices: [i],
      description: `Element at index ${i} is in correct position`,
    });
  }

  steps.push({
    type: AnimationStepType.Sorted,
    indices: [n - 1],
    description: "Array is fully sorted",
  });

  return steps;
}
