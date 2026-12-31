import { Link } from 'react-router-dom'
import { salonPath } from '../constants/routes'

export default function SalonCard({ salon }) {
  return (
    <Link to={salonPath(salon.id)} className="block rounded-xl border border-stone-200 bg-white p-4 hover:shadow-md">
      <h2 className="font-semibold">{salon.name}{salon.favourite && <span className="text-rose-700"> ♥</span>}</h2>
      <p className="text-sm text-stone-600">{salon.area} · ★ {salon.rating}</p>
    </Link>
  )
}
