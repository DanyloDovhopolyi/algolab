import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AlgorithmType } from "@/lib/types";
import { defaultSettings } from "@/lib/utils/settings/default-settings";

export interface SettingsState {
  speed: number;
  arraySize: number;
  lastSelectedAlgorithm: AlgorithmType | null;
}

const initialState: SettingsState = {
  ...defaultSettings,
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setSpeed: (state, action: PayloadAction<number>) => {
      state.speed = action.payload;
    },
    setArraySize: (state, action: PayloadAction<number>) => {
      state.arraySize = action.payload;
    },
    setLastSelectedAlgorithm: (
      state,
      action: PayloadAction<AlgorithmType | null>
    ) => {
      state.lastSelectedAlgorithm = action.payload;
    },
  },
});

export const { setSpeed, setArraySize, setLastSelectedAlgorithm } =
  settingsSlice.actions;

export default settingsSlice.reducer;
