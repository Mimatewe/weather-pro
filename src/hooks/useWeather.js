import { useState, useEffect } from 'react'
import { getCurrentWeather, getForecast } from '../services/weatherApi'
import { CONFIG } from '../utils/constants'

function readCache(key) {
  try {
    const cached = sessionStorage.getItem(key)
    if (!cached) return null

    const parsed = JSON.parse(cached)
    if (Date.now() - parsed.timestamp > CONFIG.CACHE_DURATION) return null

    return parsed
  } catch {
    return null
  }
}

function writeCache(key, data) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ ...data, timestamp: Date.now() }))
  } catch {
    // Storage can fail in private browsing; the app should still work.
  }
}

function getErrorMessage(error) {
  if (error.status === 401 || error.status === 403) {
    return error.message
  }

  if (error.status === 404) {
    return 'City not found. Check the spelling and try again.'
  }

  return 'Weather service is unavailable right now. Try again shortly.'
}

export function useWeather(initialCity = CONFIG.DEFAULT_CITY) {
  const [city, setCity] = useState(initialCity)
  const [units, setUnits] = useState('metric')
  const [current, setCurrent] = useState(null)
  const [forecast, setForecast] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [updatedAt, setUpdatedAt] = useState(null)

  useEffect(() => {
    let active = true
    const requestedCity = city.trim() || CONFIG.DEFAULT_CITY
    const cacheKey = `weather:${requestedCity.toLowerCase()}:${units}`

    async function fetchWeather() {
      const cached = readCache(cacheKey)

      if (cached) {
        if (!active) return
        setCurrent(cached.current)
        setForecast(cached.forecast)
        setUpdatedAt(cached.timestamp)
        setError(null)
        setLoading(false)
        return
      }

      setLoading(true)
      setError(null)

      try {
        const [currentData, forecastData] = await Promise.all([
          getCurrentWeather({ city: requestedCity, units }),
          getForecast({ city: requestedCity, units }),
        ])

        if (!active) return

        const nextForecast = forecastData.list || []
        const timestamp = Date.now()

        setCurrent(currentData)
        setForecast(nextForecast)
        setUpdatedAt(timestamp)
        setError(null)
        writeCache(cacheKey, { current: currentData, forecast: nextForecast })
      } catch (err) {
        if (!active) return
        setError(getErrorMessage(err))
        setCurrent(null)
        setForecast([])
        setUpdatedAt(null)
      } finally {
        if (active) setLoading(false)
      }
    }

    queueMicrotask(fetchWeather)

    return () => {
      active = false
    }
  }, [city, units])

  function search(nextCity) {
    const normalized = nextCity.trim()
    if (normalized) setCity(normalized)
  }

  function toggleUnits() {
    setUnits((prev) => (prev === 'metric' ? 'imperial' : 'metric'))
  }

  return { city, current, forecast, loading, error, units, updatedAt, search, toggleUnits }
}
