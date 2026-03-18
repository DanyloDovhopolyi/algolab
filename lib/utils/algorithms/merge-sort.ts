import type { ArrayElement, AnimationStep } from "@/lib/types";
import { AnimationStepType } from "@/lib/types";

export function mergeSort(array: ArrayElement[]): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...array];
  const n = arr.length;

  const sortedRanges: Array<{ start: number; end: number }> = [];

  function merge(left: number, mid: number, right: number): void {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);

    steps.push({
      type: AnimationStepType.Highlight,
      indices: Array.from({ length: right - left + 1 }, (_, idx) => left + idx),
      description: `Merging subarrays [${left}...${mid}] and [${mid + 1}...${right}]`,
    });

    let i = 0;
    let j = 0;
    let k = left;
    const temp: ArrayElement[] = [];

    while (i < leftArr.length && j < rightArr.length) {
      steps.push({
        type: AnimationStepType.Compare,
        indices: [left + i, mid + 1 + j],
        description: `Comparing ${leftArr[i].value} and ${rightArr[j].value}`,
      });

      if (leftArr[i].value <= rightArr[j].value) {
        temp.push(leftArr[i]);
        steps.push({
          type: AnimationStepType.Highlight,
          indices: [k],
          description: `Selecting ${leftArr[i].value} from left subarray`,
        });
        i++;
      } else {
        temp.push(rightArr[j]);
        steps.push({
          type: AnimationStepType.Highlight,
          indices: [k],
          description: `Selecting ${rightArr[j].value} from right subarray`,
        });
        j++;
      }
      k++;
    }

    while (i < leftArr.length) {
      temp.push(leftArr[i]);
      steps.push({
        type: AnimationStepType.Highlight,
        indices: [k],
        description: `Copying remaining ${leftArr[i].value} from left`,
      });
      i++;
      k++;
    }

    while (j < rightArr.length) {
      temp.push(rightArr[j]);
      steps.push({
        type: AnimationStepType.Highlight,
        indices: [k],
        description: `Copying remaining ${rightArr[j].value} from right`,
      });
      j++;
      k++;
    }

    for (let idx = 0; idx < temp.length; idx++) {
      const targetIndex = left + idx;
      if (arr[targetIndex].value !== temp[idx].value) {
        const currentIndex = arr.findIndex(
          (el, i) => el.value === temp[idx].value && i >= left && i <= right,
        );
        if (currentIndex !== -1 && currentIndex !== targetIndex) {
          steps.push({
            type: AnimationStepType.Swap,
            indices: [currentIndex, targetIndex],
            description: `Placing ${temp[idx].value} at position ${targetIndex}`,
          });
          [arr[currentIndex], arr[targetIndex]] = [
            arr[targetIndex],
            arr[currentIndex],
          ];
        } else {
          arr[targetIndex] = temp[idx];
        }
      }
    }

    sortedRanges.push({ start: left, end: right });
  }

  function sort(left: number, right: number): void {
    if (left < right) {
      const mid = Math.floor((left + right) / 2);

      steps.push({
        type: AnimationStepType.Highlight,
        indices: [mid],
        description: `Dividing at index ${mid}`,
      });

      sort(left, mid);
      sort(mid + 1, right);
      merge(left, mid, right);
    }
  }

  if (n > 0) {
    sort(0, n - 1);

    steps.push({
      type: AnimationStepType.Sorted,
      indices: Array.from({ length: n }, (_, i) => i),
      description: "Array is fully sorted",
    });
  }

  return steps;
}
