interface PlantCounterProps {
  total: number;
}

export function PlantCounter({ total }: PlantCounterProps) {
  return <p>Всего растений: {total}</p>;
}
