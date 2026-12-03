import type { FortuneType } from "@/shared/constants/fortune";

export interface SavedReading {
  id: string;
  type: FortuneType;
  title: string;
  createdAt: string;
  question?: string;
  computed: unknown;
  text: string;
}

const STORAGE_KEY = "fortune_app_history_v1";
const OBFUSCATION_SALT = "fortune-app-local-v1";

function encodeSafe(raw: string): string {
  // Mã hóa nhẹ UTF-8 -> base64 để không lưu plain text trực tiếp ngày sinh trong localStorage (BR-21).
  const bytes = new TextEncoder().encode(raw);
  const saltBytes = new TextEncoder().encode(OBFUSCATION_SALT);
  const xored = bytes.map((b, i) => b ^ saltBytes[i % saltBytes.length]);
  let bin = "";
  xored.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin);
}

function decodeSafe(encoded: string): string {
  const bin = atob(encoded);
  const saltBytes = new TextEncoder().encode(OBFUSCATION_SALT);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i) ^ saltBytes[i % saltBytes.length];
  }
  return new TextDecoder().decode(bytes);
}

export function loadHistory(): SavedReading[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(decodeSafe(raw)) as SavedReading[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistHistory(items: SavedReading[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, encodeSafe(JSON.stringify(items.slice(0, 30))));
  } catch {
    // Bỏ qua nếu trình duyệt chặn storage hoặc đầy dung lượng.
  }
}

export function saveReadingToHistory(entry: Omit<SavedReading, "id" | "createdAt">): SavedReading {
  const item: SavedReading = {
    ...entry,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
  };
  const current = loadHistory();
  persistHistory([item, ...current]);
  return item;
}

export function deleteReadingFromHistory(id: string): SavedReading[] {
  const next = loadHistory().filter((item) => item.id !== id);
  persistHistory(next);
  return next;
}

export function clearAllHistory(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
