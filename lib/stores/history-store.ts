import { create } from 'zustand'
import { createClient } from '@/lib/supabase/client'

interface TripHistoryItem {
  id: string
  destination: string
  start_date: string
  end_date: string
  person_count: number
  budget?: number
  activities: string[]
  itinerary?: any
  created_at: string
}

interface HistoryStore {
  history: TripHistoryItem[]
  isLoading: boolean
  fetchHistory: () => Promise<void>
  saveTrip: (tripData: Omit<TripHistoryItem, 'id' | 'created_at'>) => Promise<void>
  deleteTrip: (id: string) => Promise<void>
}

export const useHistoryStore = create<HistoryStore>((set, get) => ({
  history: [],
  isLoading: false,

  fetchHistory: async () => {
    set({ isLoading: true })
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data, error } = await supabase
        .from('trip_history')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      set({ history: data || [] })
    } catch (error) {
      console.error('Error fetching history:', error)
    } finally {
      set({ isLoading: false })
    }
  },

  saveTrip: async (tripData) => {
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('User not authenticated')

      const { data, error } = await supabase
        .from('trip_history')
        .insert([{ ...tripData, user_id: user.id }])
        .select()
        .single()

      if (error) throw error
      
      set(state => ({ 
        history: [data, ...state.history] 
      }))
    } catch (error) {
      console.error('Error saving trip:', error)
    }
  },

  deleteTrip: async (id) => {
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('trip_history')
        .delete()
        .eq('id', id)

      if (error) throw error
      
      set(state => ({ 
        history: state.history.filter(item => item.id !== id) 
      }))
    } catch (error) {
      console.error('Error deleting trip:', error)
    }
  }
}))
