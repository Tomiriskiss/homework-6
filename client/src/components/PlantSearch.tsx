interface PlantSearchProps {
  query: string;
  onChange: (query: string) => void;
}

export function PlantSearch({ query, onChange }: PlantSearchProps) {
  return (
    <input
      type="search"
      aria-label="Поиск по названию"
      placeholder="Поиск по названию"
      value={query}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
