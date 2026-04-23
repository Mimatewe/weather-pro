export const CONFIG = {
  API_KEY: import.meta.env.VITE_WEATHER_API_KEY,
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://api.openweathermap.org/data/2.5',
  DEFAULT_CITY: import.meta.env.VITE_DEFAULT_CITY || 'Calgary',
  CACHE_DURATION: Number(import.meta.env.VITE_CACHE_DURATION_MS) || 600000,
}

export const POPULAR_CITIES = ['Calgary', 'Addis Ababa', 'London', 'Tokyo', 'New York']
