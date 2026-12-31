import { useQuery } from '@tanstack/react-query'
import { getSalons } from '../api/salons'

export default function useSalons() {
  const { data, isPending, isError } = useQuery({
    queryKey: ['salons'],
    queryFn: ({ signal }) => getSalons(signal),
  })

  // If a later refetch fails, keep showing the data we already have
  return { salons: data ?? [], loading: isPending, error: isError && !data }
}
