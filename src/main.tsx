import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { PetView } from './PetView.tsx';
import { applyAction, initialPet, removeEntry } from './pet.ts';
import type { Action, Entry } from './pet.ts';

function App() {
  const [name, setName] = useState('');
  const [pet, setPet] = useState(initialPet);
  const [entries, setEntries] = useState<Entry[]>([]);

  function handleAction(action: Action) {
    // 4.
    setPet(previous => applyAction(previous, action));
    const newEntry :Entry= {id : crypto.randomUUID(), action : action};
    setEntries((previous) => [...previous, newEntry]);
  }

  function reset() {
    // Шаг 5. Сбросьте показатели и журнал. Сохраните имя.
    setEntries([]);
    setPet({fullness: 50, mood: 50, energy: 50});
  }

  return <PetView name={name} pet={pet} entries={entries} onName={setName}
    onAction={handleAction} onRemove={id => setEntries(previous => removeEntry(previous, id))}
    onReset={reset} />;
}

createRoot(document.getElementById('root')!).render(<App />);
