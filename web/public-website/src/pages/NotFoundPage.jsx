import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="container py-16 text-center">
      <p className="font-mono text-sm font-semibold text-primary-600">404</p>
      <h1 className="mt-2 text-3xl font-bold text-secondary-900">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-secondary-600">
        The route you requested does not exist.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center justify-center rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
      >
        Back to Home
      </Link>
    </div>
  )
}
