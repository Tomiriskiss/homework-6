import type { Plant } from '../api';

interface PlantListProps {
  plants: Plant[];
  isSearching: boolean;
}

export function PlantList({ plants, isSearching }: PlantListProps) {
  if (plants.length === 0) {
    return isSearching ? <p>Ничего не найдено.</p> : <p>Список пуст.</p>;
  }

  return (
    <ul>
      {plants.map((plant) => (
        <li key={plant.id}>{plant.title}</li>
      ))}
    </ul>
  );
}
