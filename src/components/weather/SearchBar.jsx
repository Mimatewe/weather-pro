import { useState } from 'react'
import { POPULAR_CITIES } from '../../utils/constants'
import Button from '../ui/Button'
import Input from '../ui/Input'

export default function SearchBar({ currentCity, onSearch, loading }) {
  const [input, setInput] = useState(currentCity || '')

  function handleSubmit(e) {
    e.preventDefault()
    onSearch(input)
  }

  function handleQuickSearch(city) {
    setInput(city)
    onSearch(city)
  }

  return (
    <section className="search-panel" aria-label="Weather search">
      <form onSubmit={handleSubmit} className="search-form">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search any city"
          aria-label="City name"
        />
        <Button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </Button>
      </form>

      <div className="quick-search" aria-label="Popular city searches">
        {POPULAR_CITIES.map((city) => (
          <button key={city} type="button" onClick={() => handleQuickSearch(city)}>
            {city}
          </button>
        ))}
      </div>
    </section>
  )
}
