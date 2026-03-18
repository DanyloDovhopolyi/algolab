"use client";

import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setSpeed, setArraySize } from "@/lib/store/slices/settings-slice";
import {
  settingsConstraints,
  speedPresets,
} from "@/lib/utils/settings/default-settings";
import { Slider, Button } from "@/components/ui";

export function SettingsPanel() {
  const dispatch = useAppDispatch();
  const { speed, arraySize } = useAppSelector((state) => state.settings);

  const handleSpeedChange = (newSpeed: number) => {
    dispatch(setSpeed(newSpeed));
  };

  const handleArraySizeChange = (newSize: number) => {
    dispatch(setArraySize(newSize));
  };

  const handleSpeedPreset = (preset: keyof typeof speedPresets) => {
    dispatch(setSpeed(speedPresets[preset]));
  };

  return (
    <div className="space-y-6">
      <Slider
        id="speed-slider"
        label="Animation Speed"
        min={settingsConstraints.speed.min}
        max={settingsConstraints.speed.max}
        step={settingsConstraints.speed.step}
        value={speed}
        onValueChange={handleSpeedChange}
        showLabels
        showValue
      />
      <div className="flex flex-wrap gap-2">
        {Object.entries(speedPresets).map(([preset, value]) => (
          <Button
            key={preset}
            onClick={() =>
              handleSpeedPreset(preset as keyof typeof speedPresets)
            }
            variant={speed === value ? "primary" : "ghost"}
            size="sm"
          >
            {preset.replace(/([A-Z])/g, " $1").trim()}
          </Button>
        ))}
      </div>
      <Slider
        id="array-size-input"
        label="Array Size"
        min={settingsConstraints.arraySize.min}
        max={settingsConstraints.arraySize.max}
        step={settingsConstraints.arraySize.step}
        value={arraySize}
        onValueChange={handleArraySizeChange}
        showLabels
        showValue
      />
    </div>
  );
}
