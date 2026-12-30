import type { Plant } from '../api';

interface PlantListProps {
  plants: Plant[];
  isSearching: boolean;
}

export function PlantList({ plants, isSearching }: PlantListProps) {
  if (plants.length === 0) {
    return isSearching ? (
      <p>По вашему запросу ничего не нашлось. Попробуйте изменить название или сбросить фильтры.</p>
    ) : (
      <p>Список растений пока пуст — нажмите «Добавить растение», чтобы внести первую запись.</p>
    );
  }

  return (
    <ul>
      {plants.map((plant) => (
        <li key={plant.id}>{plant.title}</li>
      ))}
    </ul>
  );
}
