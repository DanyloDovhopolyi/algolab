import type { AlgorithmType } from "@/lib/types";

export interface DefaultSettings {
  speed: number;
  arraySize: number;
  lastSelectedAlgorithm: AlgorithmType | null;
}

export const defaultSettings: DefaultSettings = {
  speed: 500,
  arraySize: 20,
  lastSelectedAlgorithm: null,
};

export interface SettingsConstraints {
  speed: {
    min: number;
    max: number;
    step: number;
  };
  arraySize: {
    min: number;
    max: number;
    step: number;
  };
}

export const settingsConstraints: SettingsConstraints = {
  speed: {
    min: 50,
    max: 2000,
    step: 50,
  },
  arraySize: {
    min: 5,
    max: 100,
    step: 5,
  },
};

export const speedPresets = {
  veryFast: 100,
  fast: 250,
  normal: 500,
  slow: 1000,
  verySlow: 2000,
} as const;

export type SpeedPreset = keyof typeof speedPresets;
