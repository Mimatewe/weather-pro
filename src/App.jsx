import { useWeather } from './hooks/useWeather'
import SearchBar from './components/weather/SearchBar'
import WeatherCard from './components/weather/WeatherCard'
import ForecastList from './components/weather/ForecastList'
import ErrorBanner from './components/weather/ErrorBanner'
import Spinner from './components/ui/Spinner'
import Container from './components/layout/Container'
import { formatHour } from './utils/format'

function App() {
  const { city, current, forecast, loading, error, units, updatedAt, search, toggleUnits } = useWeather()

  return (
    <Container>
      <section className="hero">
        <header className="site-header">
          <div className="brand-mark" aria-hidden="true">
            W
          </div>
          <div>
            <p className="eyebrow">Live forecast desk</p>
            <h1>Weather Pro</h1>
          </div>

          <button onClick={toggleUnits} className="unit-toggle" type="button">
            Use {units === 'metric' ? 'Fahrenheit' : 'Celsius'}
          </button>
        </header>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">Fast city search, current conditions, and the week ahead.</p>
            <h2>Plan around the sky before it changes.</h2>
            <p>
              Search a city to see temperature, wind, visibility, sunrise, sunset, and a five-day
              forecast from OpenWeather.
            </p>
          </div>

          <SearchBar currentCity={city} onSearch={search} loading={loading} />
        </div>
      </section>

      <ErrorBanner message={error} />

      {loading && !current ? <Spinner /> : null}

      {current ? (
        <section className="weather-layout">
          <div>
            <WeatherCard data={current} units={units} />
            {updatedAt ? <p className="updated-at">Updated at {formatHour(updatedAt / 1000)}</p> : null}
          </div>
          <ForecastList data={forecast} units={units} />
        </section>
      ) : null}
    </Container>
  )
}

export default App
