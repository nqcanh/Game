import { XIN_QUE_TOPICS, type FortuneLevel, type XinQueTopicId } from "../../data/xin-que";

export interface XinQueResult {
  topic: XinQueTopicId;
  topicLabel: string;
  number: number;
  title: string;
  level: FortuneLevel;
  meaning: string;
  luckyNumber: string;
  luckyColor: string;
}

function secureIndex(max: number): number {
  const buf = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / max) * max;
  do {
    globalThis.crypto.getRandomValues(buf);
  } while (buf[0] >= limit);
  return buf[0] % max;
}

export function drawXinQue(topic: XinQueTopicId): XinQueResult {
  const group = XIN_QUE_TOPICS[topic] ?? XIN_QUE_TOPICS["tinh-duyen"];
  const picked = group.items[secureIndex(group.items.length)];
  return {
    topic: group.id,
    topicLabel: group.label,
    number: picked.number,
    title: picked.title,
    level: picked.level,
    meaning: picked.meaning,
    luckyNumber: picked.luckyNumber,
    luckyColor: picked.luckyColor,
  };
}
