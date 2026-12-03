"use client";
import { useState, type FormEvent } from "react";

export interface ChatMessageItem {
  id: string;
  sender: string;
  text: string;
  channel: "zone" | "global";
  ts: number;
}

interface ChatPanelProps {
  messages: ChatMessageItem[];
  onSendMessage: (text: string, channel: "zone" | "global") => void;
}

export function ChatPanel({ messages, onSendMessage }: ChatPanelProps) {
  const [channel, setChannel] = useState<"zone" | "global">("zone");
  const [draft, setDraft] = useState("");
  const [collapsed, setCollapsed] = useState(false);

  const visibleMessages = messages.filter((m) => m.channel === channel).slice(-24);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const clean = draft.trim();
    if (!clean) return;
    onSendMessage(clean, channel);
    setDraft("");
  };

  return (
    <div
      className="glass-panel"
      style={{
        width: collapsed ? 160 : 290,
        padding: "8px 10px",
        pointerEvents: "auto",
        fontSize: "0.8rem",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
        <div style={{ display: "flex", gap: 4 }}>
          <button
            type="button"
            className="mini-pill"
            aria-pressed={channel === "zone"}
            onClick={() => setChannel("zone")}
          >
            Khu vực
          </button>
          {!collapsed && (
            <button
              type="button"
              className="mini-pill"
              aria-pressed={channel === "global"}
              onClick={() => setChannel("global")}
            >
              Thành phố
            </button>
          )}
        </div>
        <button
          type="button"
          className="mini-pill"
          onClick={() => setCollapsed((v) => !v)}
          aria-label={collapsed ? "Mở khung chat" : "Thu gọn khung chat"}
        >
          {collapsed ? "💬+" : "−"}
        </button>
      </div>

      {!collapsed && (
        <>
          <div
            style={{
              height: 110,
              overflowY: "auto",
              marginTop: 6,
              marginBottom: 6,
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            {visibleMessages.length === 0 ? (
              <div style={{ opacity: 0.65 }}>Chưa có tin nhắn nào ở kênh này.</div>
            ) : (
              visibleMessages.map((m) => (
                <div key={m.id} style={{ lineHeight: 1.3 }}>
                  <strong style={{ color: "#e8b04a" }}>{m.sender}: </strong>
                  <span>{m.text}</span>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", gap: 4 }}>
            <input
              type="text"
              maxLength={80}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Nhắn tin..."
              style={{
                flex: 1,
                minWidth: 0,
                padding: "5px 8px",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.18)",
                background: "rgba(0,0,0,0.35)",
                color: "#f3ead6",
                fontSize: "0.78rem",
              }}
            />
            <button type="submit" className="mini-pill">
              Gửi
            </button>
          </form>
        </>
      )}
    </div>
  );
}
