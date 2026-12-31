import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { ROUTES } from '../constants/routes'
import BookingForm from '../components/BookingForm'
import FavouriteButton from '../components/FavouriteButton'
import StatusMessage from '../components/StatusMessage'
import useSalons from '../hooks/useSalons'
import NotFound from './NotFound'

export default function SalonDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { key } = useLocation()
  const { salons, loading, error } = useSalons()
  const salon = salons.find((s) => String(s.id) === id)

  if (loading || error) return <StatusMessage error={error} />
  if (!salon) return <NotFound />

  // key is "default" when this page was opened directly, with no in-app history
  const goBack = () => (key === 'default' ? navigate(ROUTES.HOME) : navigate(-1))

  return (
    <>
      <button onClick={goBack} className="mb-4 text-rose-700 underline">← Back</button>
      <h1 className="text-2xl font-bold">{salon.name}</h1>
      <p className="mb-4 text-stone-600">{salon.area} · ★ {salon.rating}</p>
      <FavouriteButton salon={salon} />
      <h2 className="font-semibold">Services</h2>
      <ul className="list-disc pl-5">
        {salon.services.map((s) => <li key={s}>{s}</li>)}
      </ul>
      <BookingForm key={salon.id} salon={salon} />
    </>
  )
}
