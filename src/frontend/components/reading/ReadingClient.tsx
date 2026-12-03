"use client";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useReadingStream } from "@/frontend/hooks/useReadingStream";
import { useSpeech } from "@/frontend/hooks/useSpeech";
import { saveReadingToHistory } from "@/frontend/lib/history";
import { ZODIAC_NAMES, type FortuneType } from "@/shared/constants/fortune";
import type { ReadingRequestDto } from "@/shared/types/api";
import { Disclaimer } from "./Disclaimer";
import { ResultView } from "./ResultView";
import { TarotDeckPicker } from "./TarotDeckPicker";

export const HOURS = [
  "Tý (23h–1h)",
  "Sửu (1h–3h)",
  "Dần (3h–5h)",
  "Mão (5h–7h)",
  "Thìn (7h–9h)",
  "Tỵ (9h–11h)",
  "Ngọ (11h–13h)",
  "Mùi (13h–15h)",
  "Thân (15h–17h)",
  "Dậu (17h–19h)",
  "Tuất (19h–21h)",
  "Hợi (21h–23h)",
];
export const HOUR_VALUE = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22];

export const FORTUNE_TITLES: Record<FortuneType, string> = {
  "can-xuong": "Cân xương tính số",
  tarot: "Rút bài Tarot",
  zodiac: "Cung hoàng đạo",
  "tu-vi": "Tử vi 12 cung",
  "bat-tu": "Bát tự Tứ trụ",
  "than-so-hoc": "Thần số học",
  "xin-que": "Xin quẻ Chùa Linh",
};

interface TarotComputed {
  spread: "single" | "three" | "celtic";
  cards: Array<{ position: string; name: string; reversed: boolean }>;
}

export function ReadingClient({ type }: { type: FortuneType }) {
  const formId = useId();
  const { text, computed, status, blocked, error, start, retry } = useReadingStream();
  const speech = useSpeech();

  const [fullName, setFullName] = useState("");
  const [gender, setGender] = useState<"nam" | "nu">("nam");
  const [topic, setTopic] = useState("tong-quan");
  const [xinQueTopic, setXinQueTopic] = useState("tinh-duyen");
  const [targetYear, setTargetYear] = useState(new Date().getFullYear());
  const [date, setDate] = useState("");
  const [hourIdx, setHourIdx] = useState("unknown");
  const [zodiacMode, setZodiacMode] = useState<"horoscope" | "compatibility">("horoscope");
  const [period, setPeriod] = useState("day");
  const [signA, setSignA] = useState<string>(ZODIAC_NAMES[0]);
  const [signB, setSignB] = useState<string>(ZODIAC_NAMES[4]);
  const [spread, setSpread] = useState<"single" | "three" | "celtic">("three");
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [question, setQuestion] = useState("");
  const [followUp, setFollowUp] = useState("");
  const [copied, setCopied] = useState(false);

  const lastPayloadRef = useRef<ReadingRequestDto | null>(null);
  const savedForRunRef = useRef(false);

  const requiredTarotCount = spread === "single" ? 1 : spread === "three" ? 3 : 10;

  useEffect(() => {
    if (status === "streaming" || status === "done") {
      speech.feed(text, status === "done");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, status]);

  useEffect(() => {
    if (status === "done" && text && computed && !blocked && !savedForRunRef.current) {
      savedForRunRef.current = true;
      saveReadingToHistory({
        type,
        title: FORTUNE_TITLES[type],
        question: question || undefined,
        computed,
        text,
      });
    }
  }, [blocked, computed, question, status, text, type]);

  function toggleTarotCard(idx: number) {
    setSelectedIndices((prev) => {
      if (prev.includes(idx)) return prev.filter((x) => x !== idx);
      if (prev.length >= requiredTarotCount) return [...prev.slice(1), idx];
      return [...prev, idx];
    });
  }

  function buildInput(): Record<string, unknown> {
    const [y, m, d] = date.split("-").map(Number);
    const hour = hourIdx === "unknown" ? null : HOUR_VALUE[Number(hourIdx)];

    if (type === "xin-que") return { topic: xinQueTopic };
    if (type === "can-xuong" || type === "bat-tu") return { y, m, d, hour };
    if (type === "tu-vi") {
      return { name: fullName, gender, y, m, d, hour, topic, targetYear };
    }
    if (type === "than-so-hoc") {
      return { y, m, d, fullName: fullName || undefined, targetYear };
    }
    if (type === "zodiac") {
      return zodiacMode === "compatibility"
        ? { mode: "compatibility", signA, signB }
        : { m, d, period };
    }
    return { spread, selectedIndices };
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    speech.reset();
    savedForRunRef.current = false;
    setCopied(false);
    const payload: ReadingRequestDto = {
      type,
      input: buildInput(),
      question: question || undefined,
    };
    lastPayloadRef.current = payload;
    void start(payload);
  }

  function submitFollowUp(e: FormEvent) {
    e.preventDefault();
    if (!followUp.trim() || !lastPayloadRef.current) return;
    speech.reset();
    savedForRunRef.current = false;
    setCopied(false);
    const tarotData = type === "tarot" ? (computed as TarotComputed | null) : null;
    void start({
      ...lastPayloadRef.current,
      question: followUp.trim(),
      followUpContext: {
        previousExcerpt: text.slice(0, 600),
        tarotCards: tarotData?.cards,
      },
    });
    setFollowUp("");
  }

  async function shareReading() {
    const shareText = `${FORTUNE_TITLES[type]}\n\n${text}\n\n(Chùa Linh - Nội dung mang tính giải trí và tham khảo)`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const busy = status === "loading" || status === "streaming";
  const needsDate =
    type !== "tarot" &&
    type !== "xin-que" &&
    !(type === "zodiac" && zodiacMode === "compatibility");
  const needsHour = type === "can-xuong" || type === "tu-vi" || type === "bat-tu";

  return (
    <div>
      <form onSubmit={submit} className="glass-panel form">
        {type === "xin-que" && (
          <div className="field">
            <label htmlFor={`${formId}-xqtopic`}>Chủ đề xin quẻ</label>
            <select
              id={`${formId}-xqtopic`}
              value={xinQueTopic}
              onChange={(e) => setXinQueTopic(e.target.value)}
            >
              <option value="tinh-duyen">Tình duyên</option>
              <option value="su-nghiep">Sự nghiệp</option>
              <option value="tai-loc">Tài lộc</option>
              <option value="suc-khoe">Sức khỏe</option>
            </select>
          </div>
        )}

        {type === "zodiac" && (
          <fieldset className="mode-switch">
            <legend>Chế độ xem Cung Hoàng Đạo</legend>
            <label className="inline-radio">
              <input
                type="radio"
                name={`${formId}-zmode`}
                checked={zodiacMode === "horoscope"}
                onChange={() => setZodiacMode("horoscope")}
              />
              <span>Xem vận trình cung</span>
            </label>
            <label className="inline-radio">
              <input
                type="radio"
                name={`${formId}-zmode`}
                checked={zodiacMode === "compatibility"}
                onChange={() => setZodiacMode("compatibility")}
              />
              <span>Kiểm tra độ hợp 2 cung</span>
            </label>
          </fieldset>
        )}

        {(type === "tu-vi" || type === "than-so-hoc") && (
          <div className="field">
            <label htmlFor={`${formId}-name`}>
              Họ và tên {type === "tu-vi" ? <span aria-hidden="true">*</span> : "(tùy chọn)"}
            </label>
            <input
              id={`${formId}-name`}
              name="fullName"
              type="text"
              required={type === "tu-vi"}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ví dụ: Nguyễn Minh Anh"
              autoComplete="name"
            />
          </div>
        )}

        {type === "tu-vi" && (
          <div className="field-row">
            <div className="field">
              <label htmlFor={`${formId}-gender`}>Giới tính</label>
              <select
                id={`${formId}-gender`}
                name="gender"
                value={gender}
                onChange={(e) => setGender(e.target.value as "nam" | "nu")}
              >
                <option value="nam">Nam</option>
                <option value="nu">Nữ</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor={`${formId}-topic`}>Chủ đề luận giải</label>
              <select
                id={`${formId}-topic`}
                name="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              >
                <option value="tong-quan">Tổng quan</option>
                <option value="su-nghiep">Sự nghiệp</option>
                <option value="tinh-duyen">Tình duyên</option>
                <option value="tai-loc">Tài lộc</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor={`${formId}-year`}>Năm xem hạn</label>
              <input
                id={`${formId}-year`}
                name="targetYear"
                type="number"
                min={1950}
                max={2099}
                value={targetYear}
                onChange={(e) => setTargetYear(Number(e.target.value) || new Date().getFullYear())}
              />
            </div>
          </div>
        )}

        {needsDate && (
          <div className="field">
            <label htmlFor={`${formId}-date`}>
              Ngày sinh (dương lịch) <span aria-hidden="true">*</span>
            </label>
            <input
              id={`${formId}-date`}
              name="birthDate"
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        )}

        {needsHour && (
          <div className="field">
            <label htmlFor={`${formId}-hour`}>Giờ sinh</label>
            <select
              id={`${formId}-hour`}
              name="birthHour"
              value={hourIdx}
              onChange={(e) => setHourIdx(e.target.value)}
            >
              <option value="unknown">Không biết</option>
              {HOURS.map((h, i) => (
                <option key={h} value={i}>
                  {h}
                </option>
              ))}
            </select>
          </div>
        )}

        {type === "zodiac" && zodiacMode === "horoscope" && (
          <div className="field">
            <label htmlFor={`${formId}-period`}>Xem theo</label>
            <select
              id={`${formId}-period`}
              name="period"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            >
              <option value="day">Hôm nay</option>
              <option value="week">Tuần này</option>
              <option value="month">Tháng này</option>
            </select>
          </div>
        )}

        {type === "zodiac" && zodiacMode === "compatibility" && (
          <div className="field-row">
            <div className="field">
              <label htmlFor={`${formId}-signA`}>Cung thứ nhất</label>
              <select
                id={`${formId}-signA`}
                value={signA}
                onChange={(e) => setSignA(e.target.value)}
              >
                {ZODIAC_NAMES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor={`${formId}-signB`}>Cung thứ hai</label>
              <select
                id={`${formId}-signB`}
                value={signB}
                onChange={(e) => setSignB(e.target.value)}
              >
                {ZODIAC_NAMES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {type === "tarot" && (
          <>
            <div className="field">
              <label htmlFor={`${formId}-spread`}>Kiểu trải bài</label>
              <select
                id={`${formId}-spread`}
                name="spread"
                value={spread}
                onChange={(e) => {
                  setSpread(e.target.value as "single" | "three" | "celtic");
                  setSelectedIndices([]);
                }}
              >
                <option value="single">1 lá (Thông điệp nhanh)</option>
                <option value="three">3 lá (Quá khứ – Hiện tại – Tương lai)</option>
                <option value="celtic">Celtic Cross (10 lá chuyên sâu)</option>
              </select>
            </div>
            <TarotDeckPicker
              requiredCount={requiredTarotCount}
              selectedIndices={selectedIndices}
              onToggle={toggleTarotCard}
              onClear={() => setSelectedIndices([])}
            />
          </>
        )}

        <div className="field">
          <label htmlFor={`${formId}-question`}>Câu hỏi / Bối cảnh (tùy chọn)</label>
          <input
            id={`${formId}-question`}
            name="question"
            type="text"
            maxLength={300}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ví dụ: Công việc sắp tới của tôi thế nào?"
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? "Đang tính & luận giải…" : "Xem ngay"}
        </button>
      </form>

      {(computed !== null || Boolean(text)) && (
        <div className="paper-sheet paper-spaced">
          <ResultView type={type} data={computed} />

          {text && (
            <section className={`reading ${blocked ? "crisis-box" : ""}`} aria-live="polite">
              <div className="player">
                {speech.supported ? (
                  speech.enabled ? (
                    <>
                      <button type="button" className="btn btn-primary" onClick={speech.togglePause}>
                        {speech.paused ? "▶ Tiếp tục" : "⏸ Tạm dừng"}
                      </button>
                      <button type="button" className="btn btn-secondary" onClick={speech.rewindOne}>
                        ⏮ Tua lại 1 câu
                      </button>
                      <button type="button" className="btn btn-secondary" onClick={speech.stop}>
                        ⏹ Dừng đọc
                      </button>
                      <select
                        value={speech.rate}
                        onChange={(e) => speech.setRate(Number(e.target.value))}
                        aria-label="Tốc độ đọc"
                      >
                        <option value={0.8}>0.8x Chậm</option>
                        <option value={1}>1.0x Vừa</option>
                        <option value={1.25}>1.25x Nhanh</option>
                      </select>
                      {speech.voices.length > 0 && (
                        <select
                          value={speech.selectedVoiceId}
                          onChange={(e) => speech.setVoiceId(e.target.value)}
                          aria-label="Chọn giọng đọc"
                        >
                          <option value="auto">Giọng mặc định</option>
                          {speech.voices.map((v) => (
                            <option key={v.id} value={v.id}>
                              {v.label}
                            </option>
                          ))}
                        </select>
                      )}
                    </>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-gold"
                      onClick={() => speech.start(text, status === "done")}
                    >
                      🔊 Nghe đọc
                    </button>
                  )
                ) : (
                  <small>Trình duyệt chưa hỗ trợ đọc thành tiếng.</small>
                )}

                {status === "done" && !blocked && (
                  <button type="button" className="btn btn-secondary" onClick={shareReading}>
                    {copied ? "✓ Đã sao chép" : "📋 Chép kết quả"}
                  </button>
                )}
              </div>

              {speech.enabled && speech.sentences.length > 0 ? (
                <p className="text">
                  {speech.sentences.map((s, idx) => (
                    <span
                      key={`${idx}-${s.slice(0, 12)}`}
                      className={idx === speech.activeIndex ? "spoken-active" : undefined}
                    >
                      {s}{" "}
                    </span>
                  ))}
                </p>
              ) : (
                <p className="text">{text}</p>
              )}

              {status === "done" && !blocked && (
                <form onSubmit={submitFollowUp} className="followup-form">
                  <label htmlFor={`${formId}-followup`}>Hỏi tiếp về kết quả này</label>
                  <div className="followup-row">
                    <input
                      id={`${formId}-followup`}
                      type="text"
                      maxLength={300}
                      value={followUp}
                      onChange={(e) => setFollowUp(e.target.value)}
                      placeholder="Ví dụ: Vậy nửa cuối năm cần lưu ý điều gì?"
                    />
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={busy || !followUp.trim()}
                    >
                      Hỏi tiếp
                    </button>
                  </div>
                </form>
              )}
            </section>
          )}
        </div>
      )}

      {status === "error" && (
        <div className="glass-panel error" role="alert" style={{ marginTop: 14 }}>
          <p>{error}</p>
          <button type="button" className="btn btn-primary" onClick={retry}>
            Thử lại
          </button>
        </div>
      )}

      <Disclaimer />
    </div>
  );
}
