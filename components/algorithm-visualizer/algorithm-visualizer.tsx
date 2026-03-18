"use client";

import { ArrayBar } from "../array-bar";
import { useAppSelector } from "@/lib/store/hooks";

export function AlgorithmVisualizer() {
  const { currentArray } = useAppSelector((state) => state.algorithm);

  const maxValue = Math.max(...currentArray.map((el) => el.value), 1);
  const barWidth = currentArray.length > 0 ? 100 / currentArray.length : 0;

  if (currentArray.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-700">
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          Generate an array to start visualizing
        </p>
      </div>
    );
  }

  return (
    <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="h-96 flex items-end justify-center gap-1 pb-4">
        {currentArray.map((element) => (
          <ArrayBar
            key={element.id}
            element={element}
            maxValue={maxValue}
            width={barWidth}
          />
        ))}
      </div>
    </div>
  );
}
