export type TrainPhase = "arriving" | "boarding" | "departing" | "away";

export interface TrainScheduleState {
  phase: TrainPhase;
  progress: number;
  secondsRemaining: number;
  canBoard: boolean;
}

export const TRAIN_CYCLE_MS = 30_000;

export function getTrainState(nowMs = Date.now()): TrainScheduleState {
  const mod = ((nowMs % TRAIN_CYCLE_MS) + TRAIN_CYCLE_MS) % TRAIN_CYCLE_MS;

  if (mod < 4_000) {
    return {
      phase: "arriving",
      progress: mod / 4_000,
      secondsRemaining: Math.ceil((4_000 - mod) / 1000),
      canBoard: false,
    };
  }
  if (mod < 16_000) {
    return {
      phase: "boarding",
      progress: (mod - 4_000) / 12_000,
      secondsRemaining: Math.ceil((16_000 - mod) / 1000),
      canBoard: true,
    };
  }
  if (mod < 21_000) {
    return {
      phase: "departing",
      progress: (mod - 16_000) / 5_000,
      secondsRemaining: Math.ceil((21_000 - mod) / 1000),
      canBoard: false,
    };
  }
  return {
    phase: "away",
    progress: (mod - 21_000) / 9_000,
    secondsRemaining: Math.ceil((TRAIN_CYCLE_MS - mod) / 1000),
    canBoard: false,
  };
}
