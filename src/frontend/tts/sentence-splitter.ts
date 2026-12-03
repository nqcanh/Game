/** Lấy các câu hoàn chỉnh từ `text` bắt đầu ở vị trí `from`. */
export function takeSentences(
  text: string,
  from: number,
  final: boolean,
): { sentences: string[]; next: number } {
  const sentences: string[] = [];
  let start = from;

  for (let i = from; i < text.length; i++) {
    const c = text[i];
    if (c !== "." && c !== "!" && c !== "?" && c !== "…" && c !== "\n") continue;

    let end = i;
    while (end + 1 < text.length && /[.!?…"”’)]/.test(text[end + 1])) end++;
    const nextCh = text[end + 1];
    const complete = nextCh === undefined ? final : /\s/.test(nextCh) || c === "\n";
    if (!complete) continue;

    const s = text.slice(start, end + 1).trim();
    if (s) sentences.push(s);
    start = end + 1;
    i = end;
  }

  if (final && start < text.length) {
    const rest = text.slice(start).trim();
    if (rest) sentences.push(rest);
    start = text.length;
  }

  return { sentences, next: start };
}
