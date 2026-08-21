type CategoryFilterProps = {
  categories: string[];
  value: string;
  onChange: (value: string) => void;
  allLabel?: string;
};

export function CategoryFilter({
  categories,
  value,
  onChange,
  allLabel = 'All categories',
}: CategoryFilterProps) {
  return (
    <select
      className="filter-select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">{allLabel}</option>
      {categories.map((cat) => (
        <option key={cat} value={cat}>
          {cat}
        </option>
      ))}
    </select>
  );
}
