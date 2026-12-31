export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search by name, area or service"
      aria-label="Search salons"
      className="mb-6 w-full rounded-lg border border-stone-300 bg-white px-4 py-2"
    />
  )
}
