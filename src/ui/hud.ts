import { FORTUNE_TOPICS } from '../data/fortunes';
import { HOUR_WEIGHTS, YEAR_CAN_CHI_WEIGHTS } from '../data/can-xuong';
import type { FortuneTopicId, StationId } from '../utils/types';

export interface HudCallbacks {
  onXinQue: (topic: FortuneTopicId) => void;
  onCanXuong: (yearIdx: number, month: number, day: number, hourIdx: number) => void;
  onTarot: () => void;
  onZodiac: (day: number, month: number) => void;
}

export function initHud(callbacks: HudCallbacks) {
  const hudLayer = document.getElementById('hud-layer')!;
  const hintEl = document.getElementById('hud-hint')!;
  const stationBox = document.getElementById('station-box')!;
  const joyZone = document.getElementById('joystick-zone')!;
  const joyKnob = document.getElementById('joystick-knob')!;

  const joystick = { x: 0, y: 0 };
  let joyPointerId: number | null = null;
  let activeStationId: StationId | null = null;
  let selectedTopic: FortuneTopicId = 'tinh-duyen';

  const updateJoy = (cx: number, cy: number) => {
    const rect = joyZone.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const maxR = rect.width * 0.34;
    let dx = cx - centerX;
    let dy = cy - centerY;
    const d = Math.hypot(dx, dy);
    if (d > maxR) {
      dx = (dx / d) * maxR;
      dy = (dy / d) * maxR;
    }
    joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    joystick.x = dx / maxR;
    joystick.y = dy / maxR;
  };

  joyZone.addEventListener('pointerdown', (e) => {
    joyPointerId = e.pointerId;
    joyZone.setPointerCapture(e.pointerId);
    updateJoy(e.clientX, e.clientY);
  });
  joyZone.addEventListener('pointermove', (e) => {
    if (e.pointerId === joyPointerId) updateJoy(e.clientX, e.clientY);
  });
  const resetJoy = (e: PointerEvent) => {
    if (e.pointerId === joyPointerId) {
      joyPointerId = null;
      joyKnob.style.transform = 'translate(0px, 0px)';
      joystick.x = 0;
      joystick.y = 0;
    }
  };
  joyZone.addEventListener('pointerup', resetJoy);
  joyZone.addEventListener('pointercancel', resetJoy);

  function renderStationControls(stationId: StationId): void {
    if (stationId === 'xin-que') {
      const topics = Object.values(FORTUNE_TOPICS);
      stationBox.innerHTML = `
        <div class="station-header"><h3>🎋 Gian Xin Quẻ</h3></div>
        <div class="pill-row" role="group" aria-label="Chọn chủ đề xin quẻ">
          ${topics
            .map(
              (t) =>
                `<button type="button" class="topic-btn" data-topic="${t.id}" aria-pressed="${
                  t.id === selectedTopic ? 'true' : 'false'
                }">${t.label}</button>`
            )
            .join('')}
        </div>
        <button type="button" id="act-xin-que" class="btn btn-primary">Lắc ống xăm</button>
      `;
      stationBox.querySelectorAll('.topic-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedTopic = (btn as HTMLElement).dataset.topic as FortuneTopicId;
          stationBox.querySelectorAll('.topic-btn').forEach((b) => {
            b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
          });
        });
      });
      document.getElementById('act-xin-que')!.addEventListener('click', () => {
        callbacks.onXinQue(selectedTopic);
      });
      return;
    }

    if (stationId === 'can-xuong') {
      stationBox.innerHTML = `
        <div class="station-header"><h3>⚖️ Gian Cân Xương (Âm lịch)</h3></div>
        <div class="grid-2">
          <div>
            <label class="form-label" for="cx-year">Năm sinh</label>
            <select id="cx-year" class="select-control">
              ${YEAR_CAN_CHI_WEIGHTS.map((y, idx) => `<option value="${idx}">${y.label}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label" for="cx-month">Tháng âm</label>
            <select id="cx-month" class="select-control">
              ${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">Tháng ${i + 1}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label" for="cx-day">Ngày âm</label>
            <select id="cx-day" class="select-control">
              ${Array.from({ length: 30 }, (_, i) => `<option value="${i + 1}">Ngày ${i + 1}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label" for="cx-hour">Giờ sinh</label>
            <select id="cx-hour" class="select-control">
              ${HOUR_WEIGHTS.map((h, idx) => `<option value="${idx}">${h.label}</option>`).join('')}
            </select>
          </div>
        </div>
        <button type="button" id="act-can-xuong" class="btn btn-primary">Cân xương</button>
      `;
      document.getElementById('act-can-xuong')!.addEventListener('click', () => {
        const y = Number((document.getElementById('cx-year') as HTMLSelectElement).value);
        const m = Number((document.getElementById('cx-month') as HTMLSelectElement).value);
        const d = Number((document.getElementById('cx-day') as HTMLSelectElement).value);
        const h = Number((document.getElementById('cx-hour') as HTMLSelectElement).value);
        callbacks.onCanXuong(y, m, d, h);
      });
      return;
    }

    if (stationId === 'tarot') {
      stationBox.innerHTML = `
        <div class="station-header"><h3>🃏 Gian Bói Tarot</h3></div>
        <p style="margin:0;font-size:0.9rem;">Rút ngẫu nhiên 3 lá Ẩn chính: Quá khứ • Hiện tại • Tương lai.</p>
        <button type="button" id="act-tarot" class="btn btn-primary">Rút 3 lá bài</button>
      `;
      document.getElementById('act-tarot')!.addEventListener('click', () => {
        callbacks.onTarot();
      });
      return;
    }

    if (stationId === 'hoang-dao') {
      stationBox.innerHTML = `
        <div class="station-header"><h3>✨ Gian Cung Hoàng Đạo</h3></div>
        <div class="grid-2">
          <div>
            <label class="form-label" for="zd-day">Ngày sinh (Dương)</label>
            <select id="zd-day" class="select-control">
              ${Array.from({ length: 31 }, (_, i) => `<option value="${i + 1}">${i + 1}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label" for="zd-month">Tháng sinh (Dương)</label>
            <select id="zd-month" class="select-control">
              ${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">Tháng ${i + 1}</option>`).join('')}
            </select>
          </div>
        </div>
        <button type="button" id="act-zodiac" class="btn btn-primary">Xem cung của tôi</button>
      `;
      document.getElementById('act-zodiac')!.addEventListener('click', () => {
        const d = Number((document.getElementById('zd-day') as HTMLSelectElement).value);
        const m = Number((document.getElementById('zd-month') as HTMLSelectElement).value);
        callbacks.onZodiac(d, m);
      });
      return;
    }

    // Tử vi — Giai đoạn 2
    stationBox.innerHTML = `
      <div class="station-header"><h3>📜 Tử vi — Giai đoạn 2</h3></div>
      <p style="margin:0;font-size:0.9rem;">Gian lập lá số Tử vi 12 cung sẽ được mở trong Giai đoạn 2.</p>
      <button type="button" class="btn btn-secondary" disabled>Đang khóa (Giai đoạn 2)</button>
    `;
  }

  return {
    show() {
      hudLayer.classList.add('active');
    },
    getJoystick: () => joystick,
    setNearbyStation(station: { id: StationId; name: string } | null, busy: boolean) {
      if (!station || busy) {
        if (activeStationId !== null && !busy) {
          activeStationId = null;
          stationBox.classList.remove('visible');
        } else if (busy) {
          stationBox.classList.remove('visible');
        }
        hintEl.textContent = busy
          ? 'Đang thực hiện nghi thức...'
          : 'Đi dạo quanh Chùa Linh và tiến lại gần các gian để tương tác.';
        return;
      }

      hintEl.textContent = `Bạn đang ở gần gian: ${station.name}`;
      if (activeStationId !== station.id) {
        activeStationId = station.id;
        renderStationControls(station.id);
      }
      stationBox.classList.add('visible');
    }
  };
}
