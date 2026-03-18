import type { ArrayElement } from "@/lib/types";

export function generateRandomArray(
  size: number,
  min = 5,
  max = 100
): ArrayElement[] {
  return Array.from({ length: size }, (_, index) => ({
    id: `element-${index}`,
    value: Math.floor(Math.random() * (max - min + 1)) + min,
    isActive: false,
    isComparing: false,
    isSorted: false,
    isPivot: false,
  }));
}

export function resetArrayStates(array: ArrayElement[]): ArrayElement[] {
  return array.map((element) => ({
    ...element,
    isActive: false,
    isComparing: false,
    isSorted: false,
    isPivot: false,
  }));
}
