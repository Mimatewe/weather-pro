import { formatDay, formatTemp } from '../../utils/format'

export default function ForecastList({ data, units }) {
  const daily = getDailyForecast(data).slice(0, 5)

  if (!daily.length) return null

  return (
    <section className="forecast-section">
      <div className="section-heading">
        <p className="eyebrow">Next up</p>
        <h2>5-day outlook</h2>
      </div>

      <div className="forecast-grid">
        {daily.map((item) => (
          <article key={item.dayKey} className="forecast-card">
            <p>{formatDay(item.dt)}</p>
            <img
              src={`https://openweathermap.org/img/wn/${item.icon}@2x.png`}
              alt={item.description}
            />
            <strong>{formatTemp(item.max, units)}</strong>
            <span>{formatTemp(item.min, units)}</span>
          </article>
        ))}
      </div>
    </section>
  )
}

function getDailyForecast(items = []) {
  const days = new Map()

  items.forEach((item) => {
    const date = new Date(item.dt * 1000)
    const dayKey = date.toISOString().slice(0, 10)
    const existing = days.get(dayKey)
    const hour = date.getHours()
    const current = {
      dayKey,
      dt: item.dt,
      min: item.main.temp_min,
      max: item.main.temp_max,
      icon: item.weather[0].icon,
      description: item.weather[0].description,
      score: Math.abs(hour - 12),
    }

    if (!existing) {
      days.set(dayKey, current)
      return
    }

    days.set(dayKey, {
      ...existing,
      min: Math.min(existing.min, item.main.temp_min),
      max: Math.max(existing.max, item.main.temp_max),
      icon: current.score < existing.score ? current.icon : existing.icon,
      description: current.score < existing.score ? current.description : existing.description,
      score: Math.min(existing.score, current.score),
    })
  })

  return Array.from(days.values())
}
