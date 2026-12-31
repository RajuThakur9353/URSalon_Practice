import { useMutation, useQueryClient } from '@tanstack/react-query'
import { setFavourite } from '../api/salons'

export default function useFavourite() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: setFavourite,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['salons'] }),
  })
}
