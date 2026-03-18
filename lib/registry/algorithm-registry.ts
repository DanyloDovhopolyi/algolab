import type {
  AlgorithmType,
  AlgorithmDefinition,
  AlgorithmRegistry,
  AlgorithmMetadata,
} from "@/lib/types";
import {
  AlgorithmType as AlgorithmTypeConst,
  AlgorithmCategory,
} from "@/lib/types";
import { bubbleSort } from "@/lib/utils/algorithms/bubble-sort";
import { quickSort } from "@/lib/utils/algorithms/quick-sort";
import { mergeSort } from "@/lib/utils/algorithms/merge-sort";
import { insertionSort } from "@/lib/utils/algorithms/insertion-sort";
import { selectionSort } from "@/lib/utils/algorithms/selection-sort";

const algorithmMetadata: Record<AlgorithmType, AlgorithmMetadata> = {
  [AlgorithmTypeConst.BubbleSort]: {
    id: AlgorithmTypeConst.BubbleSort,
    name: "Bubble Sort",
    description:
      "A simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.",
    timeComplexity: {
      best: "O(n)",
      average: "O(n²)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(1)",
    category: AlgorithmCategory.Sorting,
  },
  [AlgorithmTypeConst.QuickSort]: {
    id: AlgorithmTypeConst.QuickSort,
    name: "Quick Sort",
    description:
      "An efficient sorting algorithm that works by selecting a 'pivot' element and partitioning the array around it.",
    timeComplexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(log n)",
    category: AlgorithmCategory.Sorting,
  },
  [AlgorithmTypeConst.MergeSort]: {
    id: AlgorithmTypeConst.MergeSort,
    name: "Merge Sort",
    description:
      "A divide-and-conquer algorithm that divides the array into halves, sorts them, and merges them back together.",
    timeComplexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n log n)",
    },
    spaceComplexity: "O(n)",
    category: AlgorithmCategory.Sorting,
  },
  [AlgorithmTypeConst.InsertionSort]: {
    id: AlgorithmTypeConst.InsertionSort,
    name: "Insertion Sort",
    description:
      "A simple sorting algorithm that builds the final sorted array one item at a time.",
    timeComplexity: {
      best: "O(n)",
      average: "O(n²)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(1)",
    category: AlgorithmCategory.Sorting,
  },
  [AlgorithmTypeConst.SelectionSort]: {
    id: AlgorithmTypeConst.SelectionSort,
    name: "Selection Sort",
    description:
      "A sorting algorithm that finds the minimum element from the unsorted portion and places it at the beginning.",
    timeComplexity: {
      best: "O(n²)",
      average: "O(n²)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(1)",
    category: AlgorithmCategory.Sorting,
  },
};

const algorithmImplementations: Partial<
  Record<AlgorithmType, AlgorithmDefinition["algorithm"]>
> = {
  [AlgorithmTypeConst.BubbleSort]: bubbleSort,
  [AlgorithmTypeConst.QuickSort]: quickSort,
  [AlgorithmTypeConst.MergeSort]: mergeSort,
  [AlgorithmTypeConst.InsertionSort]: insertionSort,
  [AlgorithmTypeConst.SelectionSort]: selectionSort,
};

function createAlgorithmRegistry(): AlgorithmRegistry {
  const registry = new Map<AlgorithmType, AlgorithmDefinition>();

  Object.values(AlgorithmTypeConst).forEach((algorithmType) => {
    const metadata = algorithmMetadata[algorithmType];
    const algorithm = algorithmImplementations[algorithmType];

    if (metadata && algorithm) {
      registry.set(algorithmType, {
        metadata,
        algorithm,
      });
    }
  });

  return registry;
}

export const algorithmRegistry = createAlgorithmRegistry();

export function getAlgorithm(
  type: AlgorithmType,
): AlgorithmDefinition | undefined {
  return algorithmRegistry.get(type);
}

export function getAllAlgorithms(): AlgorithmDefinition[] {
  return Array.from(algorithmRegistry.values());
}

export function getAllAlgorithmMetadata(): AlgorithmMetadata[] {
  return getAllAlgorithms().map((def) => def.metadata);
}

export function isAlgorithmRegistered(type: AlgorithmType): boolean {
  return algorithmRegistry.has(type);
}

export function getAlgorithmById(
  id: AlgorithmType,
): AlgorithmDefinition | undefined {
  return algorithmRegistry.get(id);
}
