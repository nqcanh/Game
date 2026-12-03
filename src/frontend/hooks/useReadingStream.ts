"use client";
import { useCallback, useRef, useState } from "react";
import { requestReadingStream } from "@/frontend/services/api-client";
import type { ReadingRequestDto } from "@/shared/types/api";

export type StreamStatus = "idle" | "loading" | "streaming" | "done" | "error";

const STREAM_ERROR_PREFIX = "__STREAM_ERROR__:";

export function useReadingStream() {
  const [text, setText] = useState("");
  const [computed, setComputed] = useState<unknown>(null);
  const [status, setStatus] = useState<StreamStatus>("idle");
  const [blocked, setBlocked] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const lastPayloadRef = useRef<ReadingRequestDto | null>(null);

  const start = useCallback(async (payload: ReadingRequestDto) => {
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    lastPayloadRef.current = payload;

    const timeoutId = window.setTimeout(() => {
      ctrl.abort(new Error("CLIENT_TIMEOUT"));
    }, 45_000);

    setText("");
    setComputed(null);
    setBlocked(false);
    setError(null);
    setStatus("loading");

    try {
      const res = await requestReadingStream(payload, ctrl.signal);
      if (!res.ok) {
        const j = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(j?.error ?? "Có lỗi xảy ra, bạn thử lại nhé.");
      }

      if (res.headers.get("x-blocked") === "1") {
        setBlocked(true);
      }

      const header = res.headers.get("x-computed");
      if (header) {
        setComputed(JSON.parse(decodeURIComponent(header)));
      }

      setStatus("streaming");
      const reader = res.body?.getReader();
      if (!reader) {
        setStatus("done");
        return;
      }

      const dec = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        if (acc.startsWith(STREAM_ERROR_PREFIX)) {
          // Đọc hết thông báo lỗi nếu bị chia chunk
          for (;;) {
            const rest = await reader.read();
            if (rest.done) break;
            acc += dec.decode(rest.value, { stream: true });
          }
          setError(acc.slice(STREAM_ERROR_PREFIX.length).trim());
          setStatus("error");
          return;
        }
        if (acc.length < STREAM_ERROR_PREFIX.length && STREAM_ERROR_PREFIX.startsWith(acc)) {
          continue;
        }
        setText(acc);
      }
      setStatus("done");
    } catch (e) {
      if ((e as Error).name === "AbortError") {
        setError("Kết nối quá thời gian chờ, bạn vui lòng bấm Thử lại nhé.");
        setStatus("error");
        return;
      }
      setError((e as Error).message || "Có lỗi xảy ra, bạn thử lại nhé.");
      setStatus("error");
    } finally {
      window.clearTimeout(timeoutId);
    }
  }, []);

  const retry = useCallback(() => {
    if (lastPayloadRef.current) {
      void start(lastPayloadRef.current);
    }
  }, [start]);

  return { text, computed, status, blocked, error, start, retry };
}
