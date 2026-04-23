import { capitalize, formatHour, formatTemp, formatVisibility, formatWind } from '../../utils/format'

export default function WeatherCard({ data, units }) {
  if (!data) return null

  const { name, sys, main, weather, wind, visibility } = data
  const condition = weather?.[0] || {}
  const unitLabel = units === 'metric' ? 'Celsius' : 'Fahrenheit'

  return (
    <article className="weather-card">
      <div className="weather-card__top">
        <div>
          <p className="eyebrow">Current weather</p>
          <h2>
            {name}, {sys?.country}
          </h2>
          <p className="condition">{capitalize(condition.description)}</p>
        </div>

        {condition.icon && (
          <img
            src={`https://openweathermap.org/img/wn/${condition.icon}@4x.png`}
            alt={condition.description}
            className="weather-icon"
          />
        )}
      </div>

      <div className="temperature-row">
        <p className="temperature">{formatTemp(main.temp, units)}</p>
        <div>
          <span>{unitLabel}</span>
          <strong>Feels like {formatTemp(main.feels_like, units)}</strong>
        </div>
      </div>

      <div className="weather-stats">
        <Stat label="Humidity" value={`${main.humidity}%`} />
        <Stat label="Wind" value={formatWind(wind?.speed || 0, units)} />
        <Stat label="Pressure" value={`${main.pressure} hPa`} />
        <Stat label="Visibility" value={formatVisibility(visibility)} />
        <Stat label="Sunrise" value={sys?.sunrise ? formatHour(sys.sunrise) : 'N/A'} />
        <Stat label="Sunset" value={sys?.sunset ? formatHour(sys.sunset) : 'N/A'} />
      </div>
    </article>
  )
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}
