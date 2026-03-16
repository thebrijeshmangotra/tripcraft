'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from '@/components/auth/AuthProvider'
import type { Trip } from '@/types/database'

export function useTrips() {
  const [trips, setTrips] = useState<Trip[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const supabase = createClient()

  useEffect(() => {
    if (!user) {
      setTrips([])
      setLoading(false)
      return
    }

    fetchTrips()
  }, [user])

  const fetchTrips = async () => {
    try {
      const { data, error } = await supabase
        .from('trips')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setTrips(data || [])
    } catch (error) {
      console.error('Error fetching trips:', error)
    } finally {
      setLoading(false)
    }
  }

  const createTrip = async (tripData: Omit<Trip, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
    if (!user) return null

    try {
      const { data, error } = await supabase
        .from('trips')
        .insert({
          ...tripData,
          user_id: user.id,
        })
        .select()
        .single()

      if (error) throw error
      setTrips(prev => [data, ...prev])
      return data
    } catch (error) {
      console.error('Error creating trip:', error)
      return null
    }
  }

  const updateTrip = async (id: string, updates: Partial<Trip>) => {
    try {
      const { data, error } = await supabase
        .from('trips')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      setTrips(prev => prev.map(trip => trip.id === id ? data : trip))
      return data
    } catch (error) {
      console.error('Error updating trip:', error)
      return null
    }
  }

  const deleteTrip = async (id: string) => {
    try {
      const { error } = await supabase
        .from('trips')
        .delete()
        .eq('id', id)

      if (error) throw error
      setTrips(prev => prev.filter(trip => trip.id !== id))
      return true
    } catch (error) {
      console.error('Error deleting trip:', error)
      return false
    }
  }

  return {
    trips,
    loading,
    createTrip,
    updateTrip,
    deleteTrip,
    refetch: fetchTrips,
  }
}
