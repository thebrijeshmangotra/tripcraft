import { useQuery } from '@tanstack/react-query'
import { popularIndianCities } from '@/lib/data/indian-cities'

interface City {
  id: string
  name: string
  state: string
  country: string
}

const searchIndianCities = async (query: string): Promise<City[]> => {
  if (!query || query.length < 2) return []
  
  try {
    // Primary: Indian Postal Pincode API
    const response = await fetch(
      `https://api.postalpincode.in/postoffice/${encodeURIComponent(query)}`
    )
    
    if (response.ok) {
      const data = await response.json()
      
      if (data[0] && data[0].Status === 'Success') {
        const uniqueCities = new Map()
        
        data[0].PostOffice?.forEach((office: any) => {
          const key = `${office.District}-${office.State}`
          if (!uniqueCities.has(key)) {
            uniqueCities.set(key, {
              id: key,
              name: office.District,
              state: office.State,
              country: 'India'
            })
          }
        })
        
        const results = Array.from(uniqueCities.values()).slice(0, 8)
        if (results.length > 0) return results
      }
    }
  } catch (error) {
    console.warn('API failed, using fallback cities')
  }
  
  // Fallback: Filter static popular cities
  return popularIndianCities
    .filter(city => 
      city.name.toLowerCase().includes(query.toLowerCase()) ||
      city.state.toLowerCase().includes(query.toLowerCase())
    )
    .slice(0, 8)
}

export const useCitySearch = (query: string) => {
  return useQuery({
    queryKey: ['indian-cities', query],
    queryFn: () => searchIndianCities(query),
    enabled: query.length >= 2,
    staleTime: 10 * 60 * 1000,
  })
}
