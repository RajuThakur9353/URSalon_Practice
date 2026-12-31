import { Routes, Route } from 'react-router-dom'
import { ROUTES } from './constants/routes'
import Home from './pages/Home'
import SalonDetails from './pages/SalonDetails'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <main className="mx-auto max-w-4xl p-6">
      <Routes>
        <Route path={ROUTES.HOME} element={<Home />} />
        <Route path={ROUTES.SALON_DETAILS} element={<SalonDetails />} />
        <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
      </Routes>
    </main>
  )
}
