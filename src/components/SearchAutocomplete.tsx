'use client'
import { useState, useRef, useEffect } from 'react'

interface SearchAutocompleteProps {
  placeholder?: string
  className?: string
}

export default function SearchAutocomplete({ placeholder = "Search for products...", className = "" }: SearchAutocompleteProps) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const mockSuggestions = [
    'Wireless Earbuds',
    'Smart Watch',
    'Laptop Backpack',
    'Bluetooth Speaker',
    'Phone Charger',
    'Fitness Tracker',
    'Wireless Mouse',
    'Keyboard',
    'Headphones',
    'USB Drive'
  ]

  useEffect(() => {
    if (query.length > 1) {
      const filtered = mockSuggestions.filter(item => 
        item.toLowerCase().includes(query.toLowerCase())
      )
      setSuggestions(filtered)
      setShowSuggestions(filtered.length > 0)
    } else {
      setShowSuggestions(false)
    }
  }, [query])

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion)
    setShowSuggestions(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      console.log('Search for:', query)
      setShowSuggestions(false)
    }
  }

  return (
    <div className="relative w-full">
      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length > 1 && suggestions.length > 0 && setShowSuggestions(true)}
          className={`w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${className}`}
        />
        <button type="submit" className="absolute right-2 top-2 text-gray-500 hover:text-indigo-600">
          <i className="fas fa-search"></i>
        </button>
      </form>
      
      {showSuggestions && (
        <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="p-2 hover:bg-gray-100 cursor-pointer border-b border-gray-100 last:border-b-0"
            >
              {suggestion}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}