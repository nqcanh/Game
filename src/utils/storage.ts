import type { CharacterCustomization, HistoryEntry } from './types';

const HISTORY_KEY = 'chua_linh_history_v1';
const AVATAR_KEY = 'chua_linh_avatar_v1';
let memoryFallback: HistoryEntry[] = [];
let avatarFallback: CharacterCustomization | null = null;
let storageOk = true;

export function isStorageAvailable(): boolean {
  return storageOk;
}

export function loadHistory(): HistoryEntry[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [...memoryFallback];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      memoryFallback = parsed as HistoryEntry[];
      return parsed as HistoryEntry[];
    }
    return [];
  } catch {
    storageOk = false;
    return [...memoryFallback];
  }
}

export function appendHistory(entry: HistoryEntry): HistoryEntry[] {
  const current = loadHistory();
  const next = [entry, ...current].slice(0, 60);
  memoryFallback = next;
  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    storageOk = false;
  }
  return next;
}

export function clearHistory(): void {
  memoryFallback = [];
  try {
    window.localStorage.removeItem(HISTORY_KEY);
  } catch {
    storageOk = false;
  }
}

export function saveCharacterCustomization(data: CharacterCustomization): void {
  avatarFallback = { ...data };
  try {
    window.localStorage.setItem(AVATAR_KEY, JSON.stringify(data));
  } catch {
    storageOk = false;
  }
}

export function loadCharacterCustomization(): CharacterCustomization | null {
  try {
    const raw = window.localStorage.getItem(AVATAR_KEY);
    if (!raw) return avatarFallback;
    return JSON.parse(raw) as CharacterCustomization;
  } catch {
    storageOk = false;
    return avatarFallback;
  }
}
