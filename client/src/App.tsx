import { useCallback, useEffect, useState } from 'react';
import { createPlant, fetchPlants, type Plant } from './api';
import { PlantCounter } from './components/PlantCounter';
import { PlantForm } from './components/PlantForm';
import { PlantList } from './components/PlantList';
import { PlantSearch } from './components/PlantSearch';

export function App() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [query, setQuery] = useState('');

  const loadPlants = useCallback(async () => {
    setStatus('loading');
    try {
      setPlants(await fetchPlants());
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    void loadPlants();
  }, [loadPlants]);

  async function handleAdd(title: string) {
    const created = await createPlant(title);
    setPlants((current) => [...current, created]);
  }

  const normalizedQuery = query.trim().toLowerCase();
  const visiblePlants = plants.filter((plant) =>
    plant.title.toLowerCase().includes(normalizedQuery),
  );

  return (
    <main className="page">
      <h1>Мои растения</h1>
      <PlantForm disabled={status !== 'ready'} onAdd={handleAdd} />

      {status === 'loading' && <p>Загрузка…</p>}
      {status === 'error' && (
        <div className="error" role="alert">
          <p>Не удалось загрузить список. Проверьте, запущен ли сервер.</p>
          <button type="button" onClick={() => void loadPlants()}>
            Повторить
          </button>
        </div>
      )}
      {status === 'ready' && (
        <>
          <PlantSearch query={query} onChange={setQuery} />
          <PlantCounter total={plants.length} />
          <PlantList plants={visiblePlants} isSearching={normalizedQuery !== ''} />
        </>
      )}
    </main>
  );
}
