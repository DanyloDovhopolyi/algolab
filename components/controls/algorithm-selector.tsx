"use client";

import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setSelectedAlgorithm } from "@/lib/store/slices/algorithm-slice";
import { setLastSelectedAlgorithm } from "@/lib/store/slices/settings-slice";
import type { AlgorithmType } from "@/lib/types";
import { getAllAlgorithmMetadata } from "@/lib/registry";
import { Select } from "@/components/ui";

export function AlgorithmSelector() {
  const dispatch = useAppDispatch();
  const selectedAlgorithm = useAppSelector(
    (state) => state.algorithm.selectedAlgorithm,
  );

  const algorithms = getAllAlgorithmMetadata();

  const handleAlgorithmChange = (algorithm: AlgorithmType) => {
    dispatch(setSelectedAlgorithm(algorithm));
    dispatch(setLastSelectedAlgorithm(algorithm));
  };

  const algorithmOptions = algorithms.map((algorithm) => ({
    value: algorithm.id,
    label: algorithm.name,
  }));

  return (
    <Select
      id="algorithm-select"
      label="Select Algorithm"
      value={selectedAlgorithm || ""}
      onChange={(e) => handleAlgorithmChange(e.target.value as AlgorithmType)}
      options={algorithmOptions}
      placeholder="Choose an algorithm..."
    />
  );
}
