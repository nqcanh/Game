import type { FortuneType } from "@/shared/constants/fortune";
import { TuViChart, type TuViChartData } from "./TuViChart";

interface CanXuongComputed {
  lunar: { day: number; month: number; year: number; leap: boolean; yearCanChi: string };
  hourChi: string | null;
  hourKnown: boolean;
  parts: { year: number; month: number; day: number; hour: number | null };
  label: string;
  poem: string | null;
}

interface ZodiacHoroscopeComputed {
  mode: "horoscope";
  sign: string;
  english: string;
  element: string;
}

interface ZodiacCompatComputed {
  mode: "compatibility";
  signA: string;
  signB: string;
  elementA: string;
  elementB: string;
  score: number;
  harmony: string;
}

interface TarotComputed {
  spread: "single" | "three" | "celtic";
  cards: Array<{ position: string; name: string; reversed: boolean }>;
}

interface BatTuComputed {
  lunar: { day: number; month: number; year: number; leap: boolean };
  hourKnown: boolean;
  pillars: {
    year: { canChi: string; canElement: string; chiElement: string };
    month: { canChi: string; canElement: string; chiElement: string };
    day: { canChi: string; canElement: string; chiElement: string };
    hour: { canChi: string; canElement: string; chiElement: string } | null;
  };
  dayMaster: { can: string; element: string };
  elements: Record<string, number>;
}

interface NumerologyComputed {
  lifePath: number;
  birthdayNumber: number;
  attitudeNumber: number;
  personalYear: number;
  destinyNumber: number | null;
  fullName: string | null;
}

interface XinQueComputed {
  topicLabel: string;
  number: number;
  title: string;
  level: string;
  meaning: string;
  luckyNumber: string;
  luckyColor: string;
}

export function getStampLabel(type: FortuneType, data: unknown): string {
  if (!data) return "Cát";
  if (type === "xin-que") return (data as XinQueComputed).level;
  if (type === "can-xuong") return (data as CanXuongComputed).label;
  if (type === "tarot") return "Bài";
  if (type === "zodiac") {
    const z = data as ZodiacHoroscopeComputed | ZodiacCompatComputed;
    return z.mode === "compatibility" ? `${z.score}%` : z.sign;
  }
  if (type === "tu-vi") return "Tử Vi";
  if (type === "bat-tu") return (data as BatTuComputed).dayMaster.element;
  return String((data as NumerologyComputed).lifePath);
}

export function ResultView({ type, data }: { type: FortuneType; data: unknown }) {
  if (!data) return null;

  if (type === "xin-que") {
    const q = data as XinQueComputed;
    return (
      <section className="result-box" aria-label="Kết quả xin quẻ">
        <h3>
          Quẻ số {String(q.number).padStart(2, "0")}: {q.title}
        </h3>
        <p>
          <strong>Chủ đề:</strong> {q.topicLabel} · <strong>Mức:</strong> {q.level}
        </p>
        <p>{q.meaning}</p>
        <p className="note">
          Số may mắn: <strong>{q.luckyNumber}</strong> · Màu hợp: <strong>{q.luckyColor}</strong>
        </p>
      </section>
    );
  }

  if (type === "can-xuong") {
    const cx = data as CanXuongComputed;
    const fmt = (n: number | null) => (n === null ? "không rõ" : `${n / 10} lượng`);
    return (
      <section className="result-box" aria-label="Bảng chi tiết cân xương">
        <h3>Tổng trọng lượng: {cx.label}</h3>
        <p>
          Âm lịch: {cx.lunar.day}/{cx.lunar.month}
          {cx.lunar.leap ? " (nhuận)" : ""}/{cx.lunar.year} ({cx.lunar.yearCanChi})
        </p>
        <table>
          <caption>Chi tiết trọng lượng theo năm, tháng, ngày, giờ</caption>
          <tbody>
            <tr>
              <th scope="row">Năm</th>
              <td>{fmt(cx.parts.year)}</td>
            </tr>
            <tr>
              <th scope="row">Tháng</th>
              <td>{fmt(cx.parts.month)}</td>
            </tr>
            <tr>
              <th scope="row">Ngày</th>
              <td>{fmt(cx.parts.day)}</td>
            </tr>
            <tr>
              <th scope="row">Giờ{cx.hourChi ? ` (${cx.hourChi})` : ""}</th>
              <td>{fmt(cx.parts.hour)}</td>
            </tr>
          </tbody>
        </table>
        {cx.poem && <blockquote className="poem">{cx.poem}</blockquote>}
        {!cx.hourKnown && <p className="note">Không biết giờ sinh nên độ chính xác bị giảm.</p>}
      </section>
    );
  }

  if (type === "zodiac") {
    const z = data as ZodiacHoroscopeComputed | ZodiacCompatComputed;
    if (z.mode === "compatibility") {
      return (
        <section className="result-box" aria-label="Độ hợp hai cung">
          <h3>
            {z.signA} ({z.elementA}) × {z.signB} ({z.elementB})
          </h3>
          <p>
            <strong>Độ hòa hợp: {z.score}%</strong> — {z.harmony}
          </p>
        </section>
      );
    }
    return (
      <section className="result-box" aria-label="Cung hoàng đạo">
        <h3>
          {z.sign} ({z.english})
        </h3>
        <p>Nguyên tố: {z.element}</p>
      </section>
    );
  }

  if (type === "tarot") {
    const t = data as TarotComputed;
    return (
      <section aria-label="Các lá bài Tarot đã rút">
        <div className="cards">
          {t.cards.map((c) => (
            <div className={`tarot tarot-flip ${c.reversed ? "reversed" : ""}`} key={c.position}>
              <small>{c.position}</small>
              <strong>{c.name}</strong>
              <span className="tarot-dir">{c.reversed ? "↻ Ngược" : "↑ Xuôi"}</span>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (type === "tu-vi") {
    return <TuViChart data={data as TuViChartData} />;
  }

  if (type === "bat-tu") {
    const bt = data as BatTuComputed;
    return (
      <section className="result-box" aria-label="Tứ trụ Bát Tự">
        <h3>Bát Tự Tứ Trụ</h3>
        <p>
          Nhật chủ: <strong>{bt.dayMaster.can}</strong> (hành {bt.dayMaster.element})
        </p>
        <div className="pillars-grid">
          <div className="pillar">
            <small>Trụ Năm</small>
            <strong>{bt.pillars.year.canChi}</strong>
            <span>
              {bt.pillars.year.canElement} / {bt.pillars.year.chiElement}
            </span>
          </div>
          <div className="pillar">
            <small>Trụ Tháng</small>
            <strong>{bt.pillars.month.canChi}</strong>
            <span>
              {bt.pillars.month.canElement} / {bt.pillars.month.chiElement}
            </span>
          </div>
          <div className="pillar">
            <small>Trụ Ngày</small>
            <strong>{bt.pillars.day.canChi}</strong>
            <span>
              {bt.pillars.day.canElement} / {bt.pillars.day.chiElement}
            </span>
          </div>
          <div className="pillar">
            <small>Trụ Giờ</small>
            <strong>{bt.pillars.hour ? bt.pillars.hour.canChi : "Không rõ"}</strong>
            <span>
              {bt.pillars.hour
                ? `${bt.pillars.hour.canElement} / ${bt.pillars.hour.chiElement}`
                : "Độ chính xác giảm"}
            </span>
          </div>
        </div>
        <p className="note">
          Ngũ hành:{" "}
          {Object.entries(bt.elements)
            .map(([k, v]) => `${k}: ${v}`)
            .join(" · ")}
        </p>
      </section>
    );
  }

  const num = data as NumerologyComputed;
  return (
    <section className="result-box" aria-label="Chỉ số Thần số học">
      <h3>Hồ sơ Thần Số Học{num.fullName ? ` — ${num.fullName}` : ""}</h3>
      <div className="pillars-grid">
        <div className="pillar">
          <small>Số chủ đạo</small>
          <strong>{num.lifePath}</strong>
        </div>
        <div className="pillar">
          <small>Số ngày sinh</small>
          <strong>{num.birthdayNumber}</strong>
        </div>
        <div className="pillar">
          <small>Số thái độ</small>
          <strong>{num.attitudeNumber}</strong>
        </div>
        <div className="pillar">
          <small>Năm cá nhân</small>
          <strong>{num.personalYear}</strong>
        </div>
        {num.destinyNumber !== null && (
          <div className="pillar">
            <small>Số định mệnh</small>
            <strong>{num.destinyNumber}</strong>
          </div>
        )}
      </div>
    </section>
  );
}
