"use client";

interface TarotDeckPickerProps {
  requiredCount: number;
  selectedIndices: number[];
  onToggle: (idx: number) => void;
  onClear: () => void;
}

const DECK_PREVIEW_COUNT = 22;

export function TarotDeckPicker({
  requiredCount,
  selectedIndices,
  onToggle,
  onClear,
}: TarotDeckPickerProps) {
  return (
    <div className="tarot-picker">
      <div className="tarot-picker-head">
        <span>
          Tự chọn {selectedIndices.length}/{requiredCount} lá bài úp (hoặc bấm “Xem ngay” để rút tự động)
        </span>
        {selectedIndices.length > 0 && (
          <button type="button" className="btn-secondary" onClick={onClear}>
            Chọn lại
          </button>
        )}
      </div>
      <div className="tarot-fan" role="group" aria-label="Bộ bài úp">
        {Array.from({ length: DECK_PREVIEW_COUNT }, (_, idx) => {
          const pickedOrder = selectedIndices.indexOf(idx);
          const isPicked = pickedOrder !== -1;
          return (
            <button
              key={idx}
              type="button"
              className={`tarot-back ${isPicked ? "picked" : ""}`}
              aria-pressed={isPicked}
              onClick={() => onToggle(idx)}
            >
              <span>{isPicked ? `#${pickedOrder + 1}` : "✧"}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
