'use client'

import { useState, useEffect } from 'react'
import { useCitySearch } from '@/lib/hooks/use-cities'
import { useDebounce } from '@/lib/hooks/use-debounce'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { Check, ChevronsUpDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CityAutocompleteProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

export default function CityAutocomplete({
  value,
  onChange,
  placeholder = 'Select destination...',
  className,
}: CityAutocompleteProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 300)
  const { data: cities = [], isLoading } = useCitySearch(debouncedQuery)

  const handleSelect = (cityName: string, state: string, country: string) => {
    const fullName = `${cityName}, ${state}, ${country}`
    onChange(fullName)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn('w-full justify-between', className)}
        >
          {value || placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
          <CommandInput
            placeholder="Search cities..."
            value={query}
            onValueChange={setQuery}
          />
          <CommandList>
            <CommandEmpty>
              {isLoading ? 'Searching...' : 'No cities found.'}
            </CommandEmpty>
            <CommandGroup>
              {cities.map((city) => (
                <CommandItem
                  key={city.id}
                  value={`${city.name}, ${city.state}, ${city.country}`}
                  onSelect={() =>
                    handleSelect(city.name, city.state, city.country)
                  }
                >
                  <Check
                    className={cn(
                      'mr-2 h-4 w-4',
                      value === `${city.name}, ${city.state}, ${city.country}`
                        ? 'opacity-100'
                        : 'opacity-0'
                    )}
                  />
                  <div>
                    <div className="font-medium">{city.name}</div>
                    <div className="text-muted-foreground text-sm">
                      {city.state}, {city.country}
                    </div>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
