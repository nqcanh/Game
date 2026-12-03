/** Bỏ Markdown, emoji, ký hiệu kỹ thuật trước khi đọc (BR-24). */
export function cleanForSpeech(s: string): string {
  return s
    .replace(/\p{Extended_Pictographic}/gu, "")
    .replace(/[*#_`>~|]/g, "")
    .replace(/\[(.*?)\]\(.*?\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}
