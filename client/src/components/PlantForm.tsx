import { useState, type FormEvent } from 'react';

interface PlantFormProps {
  disabled: boolean;
  onAdd: (title: string) => Promise<void>;
}

export function PlantForm({ disabled, onAdd }: PlantFormProps) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = title.trim();
    if (trimmed === '') {
      setError('Введите название растения.');
      return;
    }

    setError('');
    setIsSending(true);
    try {
      await onAdd(trimmed);
      setTitle('');
    } catch {
      setError('Не удалось добавить растение. Проверьте, запущен ли сервер.');
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="plant-title">Название растения</label>
      <div className="row">
        <input
          id="plant-title"
          maxLength={100}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="фикус или кактус"      
        />
        <button type="submit" disabled={disabled || isSending}>
          {isSending ? 'Добавляем…' : 'Добавить'}
        </button>
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
