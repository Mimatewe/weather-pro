export default function ErrorBanner({ message }) {
  if (!message) return null

  return (
    <div className="error-banner" role="alert">
      <strong>Unable to load weather.</strong>
      <span>{message}</span>
    </div>
  )
}
