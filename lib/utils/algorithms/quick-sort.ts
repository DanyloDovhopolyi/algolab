import type { ArrayElement, AnimationStep } from "@/lib/types";
import { AnimationStepType } from "@/lib/types";

export function quickSort(array: ArrayElement[]): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...array];

  function partition(low: number, high: number): number {
    const pivot = arr[high];
    let i = low - 1;

    steps.push({
      type: AnimationStepType.Pivot,
      indices: [high],
      description: `Selecting pivot: ${pivot.value} at index ${high}`,
    });

    for (let j = low; j < high; j++) {
      steps.push({
        type: AnimationStepType.Compare,
        indices: [j, high],
        description: `Comparing ${arr[j].value} with pivot ${pivot.value}`,
      });

      if (arr[j].value < pivot.value) {
        i++;
        if (i !== j) {
          steps.push({
            type: AnimationStepType.Swap,
            indices: [i, j],
            description: `Swapping ${arr[i].value} and ${arr[j].value}`,
          });
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
      }
    }

    if (i + 1 !== high) {
      steps.push({
        type: AnimationStepType.Swap,
        indices: [i + 1, high],
        description: `Placing pivot ${pivot.value} in correct position`,
      });
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    }

    steps.push({
      type: AnimationStepType.Sorted,
      indices: [i + 1],
      description: `Pivot ${pivot.value} is in correct position at index ${
        i + 1
      }`,
    });

    return i + 1;
  }

  function sort(low: number, high: number): void {
    if (low < high) {
      const pivotIndex = partition(low, high);
      sort(low, pivotIndex - 1);
      sort(pivotIndex + 1, high);
    } else if (low === high) {
      steps.push({
        type: AnimationStepType.Sorted,
        indices: [low],
        description: `Element at index ${low} is in correct position`,
      });
    }
  }

  if (arr.length > 0) {
    sort(0, arr.length - 1);
  }

  return steps;
}
