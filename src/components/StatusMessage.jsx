export default function StatusMessage({ error }) {
  return error ? (
    <p role="alert" className="text-red-700">
      Could not load salons. Check that the server is running, then refresh.
    </p>
  ) : (
    <p role="status">Loading salons…</p>
  )
}
