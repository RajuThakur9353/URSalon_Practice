import { QueryClient } from '@tanstack/react-query'

// Data counts as fresh for 1 minute, so revisiting a page does not refetch it
export const createQueryClient = () =>
  new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, retry: 1 } } })
