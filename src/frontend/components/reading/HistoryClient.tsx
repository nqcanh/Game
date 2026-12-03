"use client";
import { useEffect, useState } from "react";
import {
  clearAllHistory,
  deleteReadingFromHistory,
  loadHistory,
  type SavedReading,
} from "@/frontend/lib/history";
import { Disclaimer } from "./Disclaimer";

export function HistoryClient() {
  const [items, setItems] = useState<SavedReading[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setItems(loadHistory());
  }, []);

  function handleDeleteOne(id: string) {
    setItems(deleteReadingFromHistory(id));
  }

  function handleClearAll() {
    clearAllHistory();
    setItems([]);
  }

  async function handleShare(item: SavedReading) {
    try {
      await navigator.clipboard.writeText(`${item.title}\n\n${item.text}`);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((cur) => (cur === item.id ? null : cur)), 2000);
    } catch {
      // ignore
    }
  }

  return (
    <div>
      <div className="history-toolbar">
        <p className="note" style={{ color: "var(--gold-soft)" }}>
          Dữ liệu lưu cục bộ có mã hóa trên trình duyệt (BR-21). Bạn có thể xóa toàn bộ bất cứ lúc nào.
        </p>
        {items.length > 0 && (
          <button type="button" className="btn btn-secondary" onClick={handleClearAll}>
            Xóa toàn bộ lịch sử
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="history-card">
          <p style={{ margin: 0, textAlign: "center" }}>Chưa có lượt luận giải nào được lưu.</p>
        </div>
      ) : (
        <div className="history-list">
          {items.map((item) => (
            <article className="history-card" key={item.id}>
              <div className="history-meta">
                <span>
                  {new Date(item.createdAt).toLocaleString("vi-VN")} · {item.title}
                </span>
                <div className="history-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ minHeight: 36, padding: "4px 10px", fontSize: "0.85rem" }}
                    onClick={() => void handleShare(item)}
                  >
                    {copiedId === item.id ? "✓ Đã chép" : "Chép"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ minHeight: 36, padding: "4px 10px", fontSize: "0.85rem" }}
                    onClick={() => handleDeleteOne(item.id)}
                  >
                    Xóa
                  </button>
                </div>
              </div>
              {item.question && (
                <p style={{ margin: "4px 0", color: "var(--gold-soft)", fontSize: "0.9rem" }}>
                  Câu hỏi: {item.question}
                </p>
              )}
              <p className="text" style={{ margin: "6px 0 0", fontSize: "0.95rem" }}>
                {item.text}
              </p>
            </article>
          ))}
        </div>
      )}

      <Disclaimer />
    </div>
  );
}
