interface TuViStar {
  name: string;
  brightness?: "M" | "V" | "Đ" | "B" | "H";
  hoa?: string;
}

interface PalaceData {
  chi: string;
  name: string;
  isMenh: boolean;
  isThan: boolean;
  isLuuNien: boolean;
  hasTuan: boolean;
  hasTriet: boolean;
  daiHanFrom: number;
  daiHanTo: number;
  mainStars: TuViStar[];
  minorStars: string[];
}

export interface TuViChartData {
  name: string;
  gender: string;
  topic: string;
  targetYear: number;
  ageInTargetYear: number;
  lunar: { day: number; month: number; year: number; leap: boolean; yearCanChi: string };
  hourChi: string | null;
  hourKnown: boolean;
  banMenh: string;
  cuc: string;
  menhCucRelation: string;
  amDuongLy: string;
  daiHanDirection: string;
  menhChu: string;
  thanChu: string;
  menhChi: string;
  thanChi: string;
  luuNienChi: string;
  currentDaiHanPalace: string;
  tuHoa: Array<{ hoa: string; star: string }>;
  palaces: PalaceData[];
}

const GRID_POS_BY_CHI: Record<string, string> = {
  Tỵ: "1 / 1",
  Ngọ: "1 / 2",
  Mùi: "1 / 3",
  Thân: "1 / 4",
  Thìn: "2 / 1",
  Dậu: "2 / 4",
  Mão: "3 / 1",
  Tuất: "3 / 4",
  Dần: "4 / 1",
  Sửu: "4 / 2",
  Tý: "4 / 3",
  Hợi: "4 / 4",
};

const TOPIC_LABEL: Record<string, string> = {
  "tong-quan": "Tổng quan",
  "su-nghiep": "Sự nghiệp",
  "tinh-duyen": "Tình duyên",
  "tai-loc": "Tài lộc",
};

export function TuViChart({ data }: { data: TuViChartData }) {
  return (
    <section aria-label="Lá số Tử Vi 12 cung" className="card">
      <h2>Lá số Tử Vi 12 cung — {data.name}</h2>
      {!data.hourKnown && (
        <p className="note">
          Chưa rõ giờ sinh (tạm an theo giờ Tý để lập khung lá số), độ chính xác bị giảm.
        </p>
      )}
      <div className="tuvi-grid">
        <div className="tuvi-center">
          <strong>
            {data.banMenh} · {data.cuc}
          </strong>
          <span>
            {data.amDuongLy} · {data.menhCucRelation}
          </span>
          <span>
            Âm lịch: {data.lunar.day}/{data.lunar.month}
            {data.lunar.leap ? " (N)" : ""}/{data.lunar.year} ({data.lunar.yearCanChi})
          </span>
          <span>
            {data.gender === "nam" ? "Nam" : "Nữ"} · Giờ {data.hourChi ?? "Không rõ"} · Tuổi{" "}
            {data.ageInTargetYear} (mụ)
          </span>
          <span>
            Mệnh Chủ: {data.menhChu} · Thân Chủ: {data.thanChu}
          </span>
          <span>
            Đại hạn ({data.daiHanDirection}): {data.currentDaiHanPalace}
          </span>
          <span>
            Chủ đề: {TOPIC_LABEL[data.topic] ?? data.topic} · Lưu niên {data.targetYear} (
            {data.luuNienChi})
          </span>
          <small>
            Tứ Hóa: {data.tuHoa.map((t) => `${t.star} (${t.hoa})`).join(", ")}
          </small>
        </div>

        {data.palaces.map((p) => (
          <div
            key={p.chi}
            className={`tuvi-palace ${p.isMenh ? "is-menh" : ""} ${p.isLuuNien ? "is-luunien" : ""}`}
            style={{ gridArea: GRID_POS_BY_CHI[p.chi] }}
          >
            <div className="palace-head">
              <strong>{p.name}</strong>
              <small>
                {p.chi} · {p.daiHanFrom}–{p.daiHanTo}
              </small>
            </div>
            <div className="palace-badges">
              {p.isMenh && <span className="badge">Mệnh</span>}
              {p.isThan && <span className="badge">Thân</span>}
              {p.isLuuNien && <span className="badge accent">LN {data.targetYear}</span>}
              {p.hasTuan && <span className="badge">Tuần</span>}
              {p.hasTriet && <span className="badge">Triệt</span>}
            </div>
            <div className="palace-stars">
              {p.mainStars.length > 0
                ? p.mainStars
                    .map(
                      (s) =>
                        `${s.name}${s.brightness ? ` (${s.brightness})` : ""}${s.hoa ? ` [${s.hoa}]` : ""}`,
                    )
                    .join(", ")
                : "Vô chính diệu"}
            </div>
            {p.minorStars.length > 0 && (
              <div className="palace-minor">{p.minorStars.join(", ")}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
