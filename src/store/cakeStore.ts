import { create } from 'zustand'

export type CakeTier = {
    id: string
    color: string
    radius: number
    height: number
}

export type FlowerDecoration = {
    id: string
    type: 'rose' | 'daisy' | 'tulip'
    position: [number, number, number]
    rotation: [number, number, number]
    color: string
    scale: number
}

export type ViewSettings = {
    showDimensions: boolean
    showWireframe: boolean
    cakeShape: 'round' | 'square'
}

interface CakeState {
    tiers: CakeTier[]
    decorations: FlowerDecoration[]
    draggedFlowerType: 'rose' | 'daisy' | 'tulip' | null
    selectedDecorationId: string | null
    viewSettings: ViewSettings

    setDraggedFlowerType: (type: 'rose' | 'daisy' | 'tulip' | null) => void
    setSelectedDecorationId: (id: string | null) => void
    updateViewSettings: (settings: Partial<ViewSettings>) => void

    addTier: () => void
    removeTier: (id: string) => void
    updateTier: (id: string, updates: Partial<CakeTier>) => void
    addDecoration: (decoration: FlowerDecoration) => void
    removeDecoration: (id: string) => void
    updateDecoration: (id: string, updates: Partial<FlowerDecoration>) => void
}

export const useCakeStore = create<CakeState>((set) => ({
    tiers: [
        { id: '1', color: '#f3e5ab', radius: 2, height: 1.5 },
        { id: '2', color: '#f3e5ab', radius: 1.5, height: 1.5 },
    ],
    decorations: [],
    draggedFlowerType: null,
    selectedDecorationId: null,
    viewSettings: {
        showDimensions: false,
        showWireframe: false,
        cakeShape: 'round',
    },

    setDraggedFlowerType: (type) => set({ draggedFlowerType: type }),
    setSelectedDecorationId: (id) => set({ selectedDecorationId: id }),
    updateViewSettings: (settings) => set((state) => ({ viewSettings: { ...state.viewSettings, ...settings } })),

    addTier: () =>
        set((state) => ({
            tiers: [
                ...state.tiers,
                {
                    id: Math.random().toString(36).substr(2, 9),
                    color: '#f3e5ab',
                    radius: state.tiers.length > 0 ? state.tiers[state.tiers.length - 1].radius * 0.8 : 2,
                    height: 1.5,
                },
            ],
        })),
    removeTier: (id) =>
        set((state) => ({
            tiers: state.tiers.filter((tier) => tier.id !== id),
        })),
    updateTier: (id, updates) =>
        set((state) => ({
            tiers: state.tiers.map((tier) => (tier.id === id ? { ...tier, ...updates } : tier)),
        })),
    addDecoration: (decoration) =>
        set((state) => ({
            decorations: [...state.decorations, { ...decoration, scale: decoration.scale || 1 }],
        })),
    removeDecoration: (id) =>
        set((state) => ({
            decorations: state.decorations.filter((dec) => dec.id !== id),
        })),
    updateDecoration: (id, updates) =>
        set((state) => ({
            decorations: state.decorations.map((dec) => (dec.id === id ? { ...dec, ...updates } : dec)),
        })),
}))
