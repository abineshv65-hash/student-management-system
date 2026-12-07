export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      className="search"
      placeholder="Search by name, roll no, email or department"
      aria-label="Search students"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
