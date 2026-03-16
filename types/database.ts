export interface Trip {
  id: string
  user_id: string
  title: string
  description?: string
  destination: string
  start_date: string
  end_date: string
  budget?: number
  status: 'planning' | 'active' | 'completed'
  created_at: string
  updated_at: string
}

export interface TripDay {
  id: string
  trip_id: string
  day_number: number
  date: string
  activities: Activity[]
  created_at: string
  updated_at: string
}

export interface Activity {
  id: string
  trip_day_id: string
  title: string
  description?: string
  location?: string
  start_time?: string
  end_time?: string
  cost?: number
  category: 'transport' | 'accommodation' | 'food' | 'activity' | 'other'
  created_at: string
  updated_at: string
}
