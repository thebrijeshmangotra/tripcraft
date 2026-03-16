import { create } from 'zustand'

interface AIResponse {
  id: string
  prompt: string
  response: string
  timestamp: number
  isLoading?: boolean
}

interface AIStore {
  responses: AIResponse[]
  currentResponse: AIResponse | null
  addResponse: (response: AIResponse) => void
  setCurrentResponse: (response: AIResponse | null) => void
  updateResponse: (id: string, updates: Partial<AIResponse>) => void
}

export const useAIStore = create<AIStore>((set) => ({
  responses: [],
  currentResponse: null,
  addResponse: (response) =>
    set((state) => ({
      responses: [response, ...state.responses],
    })),
  setCurrentResponse: (response) =>
    set({ currentResponse: response }),
  updateResponse: (id, updates) =>
    set((state) => ({
      responses: state.responses.map((r) =>
        r.id === id ? { ...r, ...updates } : r
      ),
    })),
}))
