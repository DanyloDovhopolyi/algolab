"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  setOriginalArray,
  setCurrentArray,
  setSteps,
  resetAnimation,
} from "@/lib/store/slices/algorithm-slice";
import { generateRandomArray } from "@/lib/utils/array-utils";
import { useAnimation } from "@/hooks/use-animation";
import { getAlgorithm } from "@/lib/registry";
import type { AlgorithmType } from "@/lib/types";
import { Button } from "@/components/ui";

export function AlgorithmController() {
  const dispatch = useAppDispatch();
  const { selectedAlgorithm } = useAppSelector((state) => state.algorithm);
  const { arraySize } = useAppSelector((state) => state.settings);

  useAnimation();

  const generateAlgorithmSteps = (algorithmType: AlgorithmType | null) => {
    if (!algorithmType) return;

    const algorithmDef = getAlgorithm(algorithmType);
    if (!algorithmDef) {
      console.warn(`Algorithm ${algorithmType} is not registered`);
      return;
    }

    const newArray = generateRandomArray(arraySize);
    dispatch(setOriginalArray(newArray));
    dispatch(setCurrentArray(newArray));
    dispatch(resetAnimation());

    const algorithmSteps = algorithmDef.algorithm(newArray);
    dispatch(setSteps(algorithmSteps));
  };

  useEffect(() => {
    generateAlgorithmSteps(selectedAlgorithm);
  }, [selectedAlgorithm, arraySize, dispatch]);

  const handleGenerateNewArray = () => {
    generateAlgorithmSteps(selectedAlgorithm);
  };

  return (
    <Button
      onClick={handleGenerateNewArray}
      disabled={!selectedAlgorithm}
      variant="primary"
      size="lg"
    >
      Generate New Array
    </Button>
  );
}
