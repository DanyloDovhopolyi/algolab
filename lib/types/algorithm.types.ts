export const AnimationStepType = {
  Compare: "compare",
  Swap: "swap",
  Highlight: "highlight",
  Sorted: "sorted",
  Pivot: "pivot",
} as const;

export type AnimationStepType =
  (typeof AnimationStepType)[keyof typeof AnimationStepType];

export const AlgorithmType = {
  BubbleSort: "bubble-sort",
  QuickSort: "quick-sort",
  MergeSort: "merge-sort",
  InsertionSort: "insertion-sort",
  SelectionSort: "selection-sort",
} as const;

export type AlgorithmType = (typeof AlgorithmType)[keyof typeof AlgorithmType];

export const AlgorithmCategory = {
  Sorting: "sorting",
  Searching: "searching",
  Graph: "graph",
  Other: "other",
} as const;

export type AlgorithmCategory =
  (typeof AlgorithmCategory)[keyof typeof AlgorithmCategory];

export interface ArrayElement {
  id: string;
  value: number;
  isActive?: boolean;
  isComparing?: boolean;
  isSorted?: boolean;
  isPivot?: boolean;
}

export interface AnimationStep {
  type: AnimationStepType;
  indices: number[];
  description?: string;
}

export interface AlgorithmMetadata {
  id: AlgorithmType;
  name: string;
  description?: string;
  timeComplexity?: {
    best: string;
    average: string;
    worst: string;
  };
  spaceComplexity?: string;
  category?: AlgorithmCategory;
}

export interface AlgorithmFunction {
  (array: ArrayElement[]): AnimationStep[];
}

export interface AlgorithmDefinition {
  metadata: AlgorithmMetadata;
  algorithm: AlgorithmFunction;
}

export type AlgorithmRegistry = Map<AlgorithmType, AlgorithmDefinition>;

export interface AlgorithmState {
  currentArray: ArrayElement[];
  steps: AnimationStep[];
  currentStepIndex: number;
  isPlaying: boolean;
  isPaused: boolean;
  speed: number;
  arraySize: number;
  selectedAlgorithm: AlgorithmType | null;
}
