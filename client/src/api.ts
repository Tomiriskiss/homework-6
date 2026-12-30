export interface Plant {
  id: number;
  title: string;
}

const PLANTS_URL = '/api/plants';

// fetch не считает ответы 4xx/5xx ошибкой, поэтому статус проверяем сами.
async function request<T>(init?: RequestInit): Promise<T> {
  const response = await fetch(PLANTS_URL, init);
  if (!response.ok) {
    throw new Error(`Сервер ответил с ошибкой ${response.status}`);
  }
  return (await response.json()) as T;
}

export function fetchPlants(): Promise<Plant[]> {
  return request<Plant[]>();
}

export function createPlant(title: string): Promise<Plant> {
  return request<Plant>({
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
}
