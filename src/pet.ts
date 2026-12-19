export type Pet = { fullness: number; energy: number; mood: number };
export type Action = 'feed' | 'play' | 'sleep';
export type Entry = { id: string; action: Action };

export const initialPet: Pet = { fullness: 50, energy: 50, mood: 50 };

export function applyAction(pet: Pet, action: Action): Pet {
  // Шаги 2–3. Верните новый объект и ограничьте каждое число диапазоном 0–100.

  const foodSaturationPoints = 20;

  const playSaturationPoints = 5;
  const playEnergyPoints = 10;
  const playMoodPoints = 15;

  const sleepSaturationPoints = 10;
  const sleepEnergyPoints = 25;

  const maxStatisticValue = 100;

  const newPet = {...pet};

  switch (action) {
    case 'feed':
      
      if (pet.fullness <= maxStatisticValue - foodSaturationPoints)
        newPet.fullness += foodSaturationPoints;
      else
        newPet.fullness = 100;
      return newPet;
  
    case 'play':
      
      if (pet.fullness >= playSaturationPoints)
        newPet.fullness -= playSaturationPoints;
      else
        newPet.fullness = 0;

      if (pet.mood <= maxStatisticValue - playMoodPoints)
        newPet.mood += playMoodPoints;
      else
        newPet.mood = 100;

      if (pet.energy >= playEnergyPoints)
        newPet.energy -= playEnergyPoints;
      else
        newPet.energy = 0;

      return newPet;

    case 'sleep':
      if (pet.fullness >= sleepSaturationPoints)
        newPet.fullness -= sleepSaturationPoints;
      else
        newPet.fullness = 0;

      if (pet.energy <= maxStatisticValue - sleepEnergyPoints)
        newPet.energy += sleepEnergyPoints;
      else
        newPet.energy = 100;
      
      return newPet;
  }
}

export function removeEntry(entries: Entry[], id: string): Entry[] {
  // Шаг 4. Оставьте все записи, кроме записи с переданным id.
  entries = entries.filter((e) => e.id != id);
  return entries;
}
