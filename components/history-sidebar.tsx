'use client'

import { useEffect } from 'react'
import { useHistoryStore } from '@/lib/stores/history-store'
import { Button } from '@/components/ui/button'
import { Calendar, MapPin, Users, Trash2, FileClock } from 'lucide-react'
import { format } from 'date-fns'

interface HistorySidebarProps {
  onSelectTrip?: (trip: any) => void
}

export default function HistorySidebar({ onSelectTrip }: HistorySidebarProps) {
  const { history, isLoading, fetchHistory, deleteTrip } = useHistoryStore()

  useEffect(() => {
    fetchHistory()
  }, [fetchHistory])

  if (isLoading) {
    return (
      <div className="space-y-2">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-16 animate-pulse rounded bg-gray-100" />
        ))}
      </div>
    )
  }

  if (history.length === 0) {
    return (
      <div className="py-8 text-center text-gray-500">
        <FileClock className="mx-auto mb-2 h-8 w-8 opacity-50" />
        <p className="text-sm">No trip history yet</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {history.map((trip) => (
        <div
          key={trip.id}
          className="group cursor-pointer rounded-lg border p-3 hover:bg-gray-50"
          onClick={() => onSelectTrip?.(trip)}
        >
          <div className="flex items-start justify-between">
            <div className="min-w-0 flex-1">
              <h4 className="truncate text-sm font-medium">
                {trip.destination}
              </h4>
              <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                <Calendar className="h-3 w-3" />
                <span>
                  {format(new Date(trip.start_date), 'MMM d')} -{' '}
                  {format(new Date(trip.end_date), 'MMM d')}
                </span>
              </div>
              <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                <Users className="h-3 w-3" />
                <span>{trip.person_count} people</span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
              onClick={(e) => {
                e.stopPropagation()
                deleteTrip(trip.id)
              }}
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
