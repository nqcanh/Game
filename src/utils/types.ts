export type OutfitId = 'ao-dai-do' | 'ao-vang-dau-troc' | 'ao-ba-ba-xanh' | 'ao-lam';

export interface CharacterCustomization {
  name: string;
  hairStyle: string;
  hairColor: number;
  shirtColor: number;
  pantsColor: number;
  accessory: string;
  skinColor: number;
}

export type ZoneId = 'chua' | 'cong-chua' | 'fpt';

export type StationId = 'xin-que' | 'can-xuong' | 'tarot' | 'hoang-dao' | 'tu-vi';

export type FortuneTopicId = 'tinh-duyen' | 'su-nghiep' | 'tai-loc' | 'suc-khoe';

export interface HistoryEntry {
  id: string;
  timestamp: number;
  dateText: string;
  stationId: StationId;
  stationName: string;
  playerName: string;
  summary: string;
  stampText: string;
  copyText: string;
}

export interface ResultPayload {
  stationId: StationId;
  stationName: string;
  title: string;
  subtitle?: string;
  stampText: string;
  lines: Array<{ label?: string; text: string }>;
  copyText: string;
}

export interface CircleObstacle {
  x: number;
  z: number;
  radius: number;
}

// ============================================================================
// Giai đoạn 2 — Plugin / Extension Hooks (chưa kích hoạt ở Giai đoạn 1)
// ============================================================================

export interface LunarDateResult {
  yearCanChi: string;
  month: number;
  day: number;
}

/** Giai đoạn 2: Bộ chuyển đổi Dương lịch -> Âm lịch cho Cân xương */
export interface LunarConverterHook {
  convertSolarToLunar(day: number, month: number, year: number): LunarDateResult;
}

/** Giai đoạn 2: Bộ lập lá số Tử vi 12 cung */
export interface TuViChartModule {
  readonly enabled: boolean;
  generateChart(input: { name: string; day: number; month: number; year: number; hourIndex: number }): ResultPayload;
}

/** Giai đoạn 2: Đồng bộ nhiều người chơi online & chat emoji */
export interface MultiplayerHook {
  connect(playerName: string, outfit: OutfitId): void;
  sendEmoji(emoji: string): void;
  disconnect(): void;
}

/** Giai đoạn 2: Quản lý âm thanh (chuông, lắc xăm, nhạc nền) */
export interface AudioHook {
  muted: boolean;
  toggleMute(): boolean;
  playEffect(name: 'bell' | 'shake' | 'flip'): void;
}
