import { useSearchParams } from 'react-router-dom'
import SalonCard from '../components/SalonCard'
import SearchBar from '../components/SearchBar'
import StatusMessage from '../components/StatusMessage'
import useSalons from '../hooks/useSalons'

export default function Home() {
  const { salons, loading, error } = useSalons()
  // The search text lives in the URL, so it survives a refresh
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const term = query.trim().toLowerCase()
  const results = salons.filter((s) =>
    [s.name, s.area, ...s.services].some((v) => v.toLowerCase().includes(term)),
  )

  if (loading || error) return <StatusMessage error={error} />

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Salons</h1>
      <SearchBar value={query} onChange={(q) => setParams(q ? { q } : {}, { replace: true })} />
      {results.length === 0 ? (
        <p>No salons match “{query}”.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {results.map((s) => <SalonCard key={s.id} salon={s} />)}
        </div>
      )}
    </>
  )
}
