'use client'

import { useCallback, useEffect, useRef, useState, lazy } from 'react'
import { PlaneIcon } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { generateItinerary } from '@/services/ollamaService'
import { saveItinerary } from '@/services/historyService'
import { generatePdf } from '@/services/pdfService'
import { useAIGenerate } from '@/lib/hooks/use-ai'
import { useHistoryStore } from '@/lib/stores/history-store'
import AILoadingBar from '@/components/ai-loading-bar'
import {
  EmptyMuted,
  ErrorEmpty,
  SpinnerEmpty,
} from '@/components/ui/state-banner'
import dayjs from 'dayjs'
import { availableActivities, ItineraryPlan, TripDetails, View } from '@/types'
import LazyComponent from '@/components/LazyComponent'

const ItineraryDisplay = lazy(() => import('@/components/ItineraryDisplay'))
const TripForm = lazy(() => import('@/components/TripForm'))

const Home = () => {
  const [tripDetails, setTripDetails] = useState<TripDetails>({
    destination: 'Goa, India',
    startDate: dayjs().format('YYYY-MM-DD').toString(),
    endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0],
    personCount: 2,
    activities: [availableActivities[0], availableActivities[2]],
    mapPins: [],
    budget: 50000,
    searchRadius: 10,
  })
  const [itinerary, setItinerary] = useState<ItineraryPlan | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const { mutate: generateAI, isPending: isAILoading } = useAIGenerate()
  const [isGeneratingAI, setIsGeneratingAI] = useState(false)
  const [modalContent, setModalContent] = useState<{
    title: string
    body: string
  } | null>(null)

  const [view] = useState<View>('planner')
  const [selectedHistoryItem] = useState<ItineraryPlan | null>(null)
  // const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const [_user, setUser] = useState<any>(null)
  // const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    const supabase = createClient()

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const itineraryRef = useRef<HTMLDivElement>(null)

  const handleFormChange = useCallback((newDetails: Partial<TripDetails>) => {
    setTripDetails((prev) => ({ ...prev, ...newDetails }))
  }, [])

  console.log('tripDetails', tripDetails)
  const handleGeneratePlan = async () => {
    setIsLoading(true)
    setIsGeneratingAI(true)
    setError(null)
    setItinerary(null)

    try {
      const plan = await generateItinerary(tripDetails)
      setItinerary(plan)
      saveItinerary(plan)

      // Save to user history
      const { saveTrip } = useHistoryStore.getState()
      await saveTrip({
        destination: tripDetails.destination,
        start_date: tripDetails.startDate,
        end_date: tripDetails.endDate,
        person_count: tripDetails.personCount,
        budget: tripDetails.budget,
        activities: tripDetails.activities,
        itinerary: plan,
      })
    } catch (err) {
      console.error(err)
      setError(
        'Failed to generate itinerary. The AI model might be busy. Please try again.'
      )
    } finally {
      setIsLoading(false)
      setIsGeneratingAI(false)
    }
  }

  const handleBooking = (type: string, title: string) => {
    setModalContent({
      title: `Book Your ${type}`,
      body: `You are about to book for "${title}". Our platform would typically connect to multiple booking APIs for Indian users to find the best deals. For now, this is a demonstration.`,
    })
  }

  const handleDownloadPdf = () => {
    if (itineraryRef.current) {
      const currentPlan =
        view === 'history-detail' ? selectedHistoryItem : itinerary
      generatePdf(itineraryRef.current, currentPlan?.title || 'Trip-Plan')
    }
  }

  const handleSendEmail = () => {
    const currentPlan =
      view === 'history-detail' ? selectedHistoryItem : itinerary
    const email = prompt('Please enter your email to send the itinerary:')
    if (email) {
      alert(
        `A PDF of your itinerary for "${currentPlan?.title}" will be sent to ${email}. (This is a simulation)`
      )
    }
  }

  return (
    <div className="animate-fade-in grid h-auto grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4 xl:col-span-3">
        <LazyComponent
          component={TripForm}
          fallback={
            <div className="bg-card h-96 animate-pulse rounded-lg border" />
          }
          tripDetails={tripDetails}
          onDetailsChange={handleFormChange}
          onSubmit={handleGeneratePlan}
          isLoading={isLoading || isGeneratingAI}
        />
      </div>

      <div className="bg-card border-border flex min-h-[600px] flex-col rounded-lg border p-6 lg:col-span-8 xl:col-span-9">
        {isGeneratingAI && (
          <div className="mb-6">
            <AILoadingBar isLoading={isGeneratingAI} />
          </div>
        )}
        {isLoading && (
          <SpinnerEmpty
            loadingType="icon"
            title={}
            description={[
              'Our AI is crafting the perfect itinerary for you. This might take a moment.',
              'Analyzing thousands of destinations to match your preferences.',
              'Comparing flights, hotels, and activities for the best deals.',
              'Creating a personalized travel experience just for you.',
              'AI can make mistakes - please double-check facts with internet research.',
              ...(isGeneratingAI
                ? [
                    'Ollama AI is processing your request - this may take 30-60 seconds.',
                    'The AI model is generating detailed recommendations for your trip.',
                    'Please wait while we create your personalized itinerary.',
                  ]
                : []),
            ]}
          />
        )}
        {error && (
          <ErrorEmpty
            title="Oops! Something went wrong."
            description={error || 'Please try again later.'}
          />
        )}
        {itinerary && !isLoading && (
          <LazyComponent
            component={ItineraryDisplay}
            condition={!!itinerary && !isLoading}
            fallback={<div className="bg-muted h-96 animate-pulse rounded" />}
            ref={itineraryRef}
            plan={itinerary}
            onBooking={handleBooking}
            onDownloadPdf={handleDownloadPdf}
            onSendEmail={handleSendEmail}
          />
        )}
        {!isLoading && !error && !itinerary && (
          <EmptyMuted
            icon={<PlaneIcon className="text-blue-500" />}
            title={'Your Itinerary Awaits'}
            description={
              "Fill in your travel details on the left and click 'Generate Plan' to let our AI create a personalized journey just for you."
            }
          />
        )}
      </div>
    </div>
  )
}

export default Home
