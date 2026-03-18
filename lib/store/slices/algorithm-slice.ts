import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AlgorithmType, ArrayElement, AnimationStep } from '@/lib/types'

interface AlgorithmState {
	selectedAlgorithm: AlgorithmType | null
	currentArray: ArrayElement[]
	originalArray: ArrayElement[]
	steps: AnimationStep[]
	currentStepIndex: number
	isPlaying: boolean
	isPaused: boolean
}

const initialState: AlgorithmState = {
	selectedAlgorithm: null,
	currentArray: [],
	originalArray: [],
	steps: [],
	currentStepIndex: 0,
	isPlaying: false,
	isPaused: false,
}

const algorithmSlice = createSlice({
	name: 'algorithm',
	initialState,
	reducers: {
		setSelectedAlgorithm: (state, action: PayloadAction<AlgorithmType | null>) => {
			state.selectedAlgorithm = action.payload
			state.currentStepIndex = 0
			state.isPlaying = false
			state.isPaused = false
		},
		setCurrentArray: (state, action: PayloadAction<ArrayElement[]>) => {
			state.currentArray = action.payload
		},
		setOriginalArray: (state, action: PayloadAction<ArrayElement[]>) => {
			state.originalArray = action.payload
		},
		setSteps: (state, action: PayloadAction<AnimationStep[]>) => {
			state.steps = action.payload
			state.currentStepIndex = 0
		},
		setCurrentStepIndex: (state, action: PayloadAction<number>) => {
			state.currentStepIndex = action.payload
		},
		incrementStep: (state) => {
			if (state.currentStepIndex < state.steps.length - 1) {
				state.currentStepIndex += 1
			} else {
				state.isPlaying = false
			}
		},
		decrementStep: (state) => {
			if (state.currentStepIndex > 0) {
				state.currentStepIndex -= 1
			}
		},
		resetAnimation: (state) => {
			state.currentStepIndex = 0
			state.isPlaying = false
			state.isPaused = false
		},
		playAnimation: (state) => {
			state.isPlaying = true
			state.isPaused = false
		},
		pauseAnimation: (state) => {
			state.isPaused = true
			state.isPlaying = false
		},
		stopAnimation: (state) => {
			state.isPlaying = false
			state.isPaused = false
		},
	},
})

export const {
	setSelectedAlgorithm,
	setCurrentArray,
	setOriginalArray,
	setSteps,
	setCurrentStepIndex,
	incrementStep,
	decrementStep,
	resetAnimation,
	playAnimation,
	pauseAnimation,
	stopAnimation,
} = algorithmSlice.actions

export default algorithmSlice.reducer

