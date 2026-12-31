import useFavourite from '../hooks/useFavourite'

export default function FavouriteButton({ salon }) {
  const { mutate, isPending, isError } = useFavourite()

  return (
    <div className="mb-4">
      <button
        onClick={() => mutate({ id: salon.id, favourite: !salon.favourite })}
        disabled={isPending}
        aria-pressed={Boolean(salon.favourite)}
        className="rounded-lg border border-rose-700 px-4 py-2 text-rose-700 disabled:opacity-50"
      >
        {salon.favourite ? '♥ Favourited' : '♡ Favourite'}
      </button>
      {isError && <p role="alert" className="mt-2 text-red-700">Could not save. Please try again.</p>}
    </div>
  )
}
