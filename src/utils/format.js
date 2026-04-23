export function formatTemp(temp, units) {
  return `${Math.round(temp)}\u00B0${units === 'metric' ? 'C' : 'F'}`
}

export function formatWind(speed, units) {
  if (units === 'metric') return `${Math.round(speed * 3.6)} km/h`
  return `${Math.round(speed)} mph`
}

export function formatDay(timestamp) {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

export function formatHour(timestamp) {
  return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function formatVisibility(meters) {
  if (!meters && meters !== 0) return 'N/A'
  return `${(meters / 1000).toFixed(1)} km`
}

export function capitalize(text = '') {
  return text
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
