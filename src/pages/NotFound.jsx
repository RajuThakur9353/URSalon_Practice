import { Link } from 'react-router-dom'
import { ROUTES } from '../constants/routes'

export default function NotFound() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="my-3">Page not found.</p>
      <Link to={ROUTES.HOME} className="text-rose-700 underline">Go to Home</Link>
    </div>
  )
}
