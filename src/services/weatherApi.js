import { CONFIG } from '../utils/constants'

class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

function ensureApiKey() {
  if (!CONFIG.API_KEY || CONFIG.API_KEY === 'REPLACE_WITH_YOUR_ACTUAL_KEY') {
    throw new ApiError('Add your OpenWeather API key to .env.local as VITE_WEATHER_API_KEY.', 401)
  }

  if (CONFIG.API_KEY.startsWith('http') || CONFIG.API_KEY.includes('{')) {
    throw new ApiError('VITE_WEATHER_API_KEY must be only the raw OpenWeather key, not a URL.', 401)
  }
}

async function handleResponse(res) {
  if (!res.ok) {
    const error = await res.json().catch(() => ({}))
    const message = error.message ? `${error.message}` : 'Request failed'
    throw new ApiError(message, res.status)
  }

  return res.json()
}

export async function getCurrentWeather({ city, units = 'metric' }) {
  ensureApiKey()
  const params = new URLSearchParams({ q: city, appid: CONFIG.API_KEY, units })
  const res = await fetch(`${CONFIG.API_BASE_URL}/weather?${params}`)
  return handleResponse(res)
}

export async function getForecast({ city, units = 'metric' }) {
  ensureApiKey()
  const params = new URLSearchParams({ q: city, appid: CONFIG.API_KEY, units, cnt: 40 })
  const res = await fetch(`${CONFIG.API_BASE_URL}/forecast?${params}`)
  return handleResponse(res)
}

export async function getWeatherByCoords({ lat, lon, units = 'metric' }) {
  ensureApiKey()
  const params = new URLSearchParams({ lat, lon, appid: CONFIG.API_KEY, units })
  const res = await fetch(`${CONFIG.API_BASE_URL}/weather?${params}`)
  return handleResponse(res)
}
