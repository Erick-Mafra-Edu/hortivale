import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useRef, useState } from 'react';

export type GardenEntry = {
  status: 'planned' | 'growing';
  completed: number;
  reminderEnabled?: boolean;
  checkedOn?: string;
  notes?: string;
};
export type Garden = Record<string, GardenEntry | undefined>;

const storageKey = 'hortivale.garden.v1';

export function gardenDay() {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

export function useGarden() {
  const [garden, setGarden] = useState<Garden | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const updating = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(storageKey).then((raw) => {
      const saved = raw ? JSON.parse(raw) : {};
      if (!saved || typeof saved !== 'object' || Array.isArray(saved)) throw new Error();
      setGarden(saved);
    }).catch(() => setError('Não foi possível carregar sua horta.'));
  }, []);

  async function update(change: (current: Garden) => Promise<Garden>) {
    if (!garden || updating.current) return false;
    updating.current = true;
    setBusy(true);
    setError(null);
    try {
      const next = await change(garden);
      await AsyncStorage.setItem(storageKey, JSON.stringify(next));
      setGarden(next);
      return true;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Não foi possível salvar sua horta.');
      return false;
    } finally {
      updating.current = false;
      setBusy(false);
    }
  }

  return { garden, error, busy, update };
}
