export interface NumerologyInput {
  y: number;
  m: number;
  d: number;
  fullName?: string;
  targetYear?: number;
}

export interface NumerologyResult {
  lifePath: number;
  birthdayNumber: number;
  attitudeNumber: number;
  personalYear: number;
  destinyNumber: number | null;
  fullName: string | null;
}

const MASTER_NUMBERS = new Set([11, 22, 33]);

function reducePythagorean(n: number, keepMaster = true): number {
  let cur = Math.abs(Math.trunc(n));
  while (cur > 9 && !(keepMaster && MASTER_NUMBERS.has(cur))) {
    cur = String(cur)
      .split("")
      .reduce((acc, ch) => acc + Number(ch), 0);
  }
  return cur;
}

function sumDigits(n: number): number {
  return String(Math.abs(Math.trunc(n)))
    .split("")
    .reduce((acc, ch) => acc + Number(ch), 0);
}

const LETTER_MAP: Record<string, number> = {
  A: 1, J: 1, S: 1,
  B: 2, K: 2, T: 2,
  C: 3, L: 3, U: 3,
  D: 4, M: 4, V: 4,
  E: 5, N: 5, W: 5,
  F: 6, O: 6, X: 6,
  G: 7, P: 7, Y: 7,
  H: 8, Q: 8, Z: 8,
  I: 9, R: 9,
};

function nameToNumber(fullName: string): number | null {
  const ascii = fullName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toUpperCase()
    .replace(/[^A-Z]/g, "");

  if (!ascii) return null;
  const total = ascii.split("").reduce((acc, ch) => acc + (LETTER_MAP[ch] ?? 0), 0);
  return reducePythagorean(total, true);
}

export function computeNumerology(input: NumerologyInput): NumerologyResult {
  const yPart = reducePythagorean(sumDigits(input.y), true);
  const mPart = reducePythagorean(input.m, true);
  const dPart = reducePythagorean(input.d, true);

  const lifePath = reducePythagorean(yPart + mPart + dPart, true);
  const birthdayNumber = reducePythagorean(input.d, true);
  const attitudeNumber = reducePythagorean(sumDigits(input.m) + sumDigits(input.d), false);

  const targetYear = input.targetYear ?? new Date().getFullYear();
  const personalYear = reducePythagorean(
    reducePythagorean(sumDigits(targetYear), false) +
      reducePythagorean(sumDigits(input.m), false) +
      reducePythagorean(sumDigits(input.d), false),
    false,
  );

  const cleanName = input.fullName?.trim() || null;

  return {
    lifePath,
    birthdayNumber,
    attitudeNumber,
    personalYear,
    destinyNumber: cleanName ? nameToNumber(cleanName) : null,
    fullName: cleanName,
  };
}
