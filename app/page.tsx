"use client";

import { AlgorithmVisualizer } from "@/components/algorithm-visualizer";
import {
  AlgorithmSelector,
  PlaybackControls,
  SettingsPanel,
} from "@/components/controls";
import { AlgorithmController } from "@/components/algorithm-controller";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Algo Lab
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Interactive algorithm visualization tool
          </p>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Visualization Area */}
          <div className="lg:col-span-2 space-y-6">
            <AlgorithmVisualizer />
            <AlgorithmController />
          </div>

          {/* Controls Sidebar */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Controls
              </h2>
              <div className="space-y-6">
                <AlgorithmSelector />
                <PlaybackControls />
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Settings
              </h2>
              <SettingsPanel />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
