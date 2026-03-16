"use client";

import { useState, useRef, useEffect } from "react";
import { useCitySearch } from "@/lib/hooks/use-cities";
import { useDebounce } from "@/lib/hooks/use-debounce";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";
import { Button } from "./ui";

interface CityAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function CityAutocomplete({
  value,
  onChange,
  placeholder = "Enter destination...",
  className,
}: CityAutocompleteProps) {
  const [query, setQuery] = useState(value);
  const [isOpen, setIsOpen] = useState(false);
  const debouncedQuery = useDebounce(query, 300);
  const inputRef = useRef<HTMLInputElement>(null);
  const { data: cities = [], isLoading } = useCitySearch(debouncedQuery);

  console.log("cities", cities);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  const handleSelect = (cityName: string, state: string, country: string) => {
    const fullName = `${cityName}${state ? `, ${state}` : ""}, ${country}`;
    onChange(fullName);
    setQuery(fullName);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <Input
        ref={inputRef}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setTimeout(() => setIsOpen(false), 200)}
        placeholder={placeholder}
        className={className}
      />

      {isOpen && debouncedQuery.length >= 2 && (
        <div className="absolute z-50 w-full mt-1 border rounded-md shadow-lg max-h-60 overflow-auto bg-background">
          {isLoading && (
            <div className="p-3 text-sm text-gray-500">Searching...</div>
          )}

          {!isLoading && cities.length === 0 && debouncedQuery.length >= 2 && (
            <div className="p-3 text-sm text-gray-500">No cities found</div>
          )}

          {cities.map((city) => (
            <button
              key={city.id}
              onClick={() => handleSelect(city.name, city.state, city.country)}
              className="w-full p-2 text-left hover:bg-gray-100/10"
            >
              {city.name}, {city.state}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
