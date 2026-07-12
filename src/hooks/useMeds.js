import { useState, useCallback, useEffect } from 'react';
import { fmtClock } from '../data';

const STORE_KEY = 'pillnotify.meds';
const DAY_KEY = 'pillnotify.day';

function loadMeds() {
  try {
    const meds = JSON.parse(localStorage.getItem(STORE_KEY)) || [];
    // New day: reset taken flags so today's doses start fresh
    const today = new Date().toDateString();
    if (localStorage.getItem(DAY_KEY) !== today) {
      localStorage.setItem(DAY_KEY, today);
      return meds.map(m => ({ ...m, taken: false }));
    }
    return meds;
  } catch {
    return [];
  }
}

/**
 * Local medicine state management, persisted to localStorage.
 * Taken flags reset automatically each day.
 */
export function useMeds() {
  const [meds, setMeds] = useState(loadMeds);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORE_KEY, JSON.stringify(meds));
  }, [meds]);

  const addMed = useCallback(({ name, dose, stock, chip }) => {
    const parsed = stock === '' ? null : parseInt(stock, 10);
    setMeds(ms => [...ms, {
      id: Date.now(),
      name,
      dose: dose || '1 dose',
      time: chip.time,
      rawClock: chip.clock,
      clock: fmtClock(chip.clock),
      stock: parsed,
      taken: false
    }]);
    return name;
  }, []);

  const updateMed = useCallback(({ name, dose, stock, chip }) => {
    const parsed = stock === '' ? null : parseInt(stock, 10);
    setMeds(ms => ms.map(m =>
      m.id === editingId
        ? { ...m, name, dose: dose || '1 dose', time: chip.time, rawClock: chip.clock, clock: fmtClock(chip.clock), stock: parsed }
        : m
    ));
  }, [editingId]);

  const takeMed = useCallback((id) => {
    setMeds(ms => ms.map(m =>
      m.id === id
        ? { ...m, taken: true, stock: m.stock > 0 ? m.stock - 1 : m.stock }
        : m
    ));
  }, []);

  const removeMed = useCallback((id) => {
    setMeds(ms => ms.filter(m => m.id !== id));
  }, []);

  const resetMeds = useCallback(() => {
    setMeds([]);
    setEditingId(null);
  }, []);

  const editing = editingId ? meds.find(m => m.id === editingId) : null;

  return { meds, editing, editingId, setEditingId, addMed, updateMed, takeMed, removeMed, resetMeds };
}
