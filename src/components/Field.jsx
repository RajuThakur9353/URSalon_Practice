import { cloneElement } from 'react'

export default function Field({ label, id, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      {cloneElement(children, {
        id,
        'aria-invalid': Boolean(error),
        className: 'w-full rounded-lg border border-stone-300 bg-white px-3 py-2',
      })}
      {error && <p role="alert" className="mt-1 text-sm text-red-700">{error.message}</p>}
    </div>
  )
}
