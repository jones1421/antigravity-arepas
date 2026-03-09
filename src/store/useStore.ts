import { create } from 'zustand'

export type Language = 'en' | 'es'

interface AppState {
    language: Language
    setLanguage: (lang: Language) => void
    currentStep: number
    setCurrentStep: (step: number) => void
    masaRatio: { water: number; masa: number }
    setMasaRatio: (ratio: { water: number; masa: number }) => void
    isCompleted: boolean
    setIsCompleted: (completed: boolean) => void
    reset: () => void
}

export const useStore = create<AppState>((set) => ({
    language: 'en',
    setLanguage: (lang) => set({ language: lang }),
    currentStep: 1,
    setCurrentStep: (step) => set({ currentStep: step }),
    masaRatio: { water: 0, masa: 0 },
    setMasaRatio: (ratio) => set({ masaRatio: ratio }),
    isCompleted: false,
    setIsCompleted: (completed) => set({ isCompleted: completed }),
    reset: () => set({ currentStep: 1, masaRatio: { water: 0, masa: 0 }, isCompleted: false }),
}))
