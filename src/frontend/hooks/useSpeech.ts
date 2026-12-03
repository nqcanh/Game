"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { cleanForSpeech } from "@/frontend/tts/clean-text";
import { takeSentences } from "@/frontend/tts/sentence-splitter";

export interface SpeechVoiceOption {
  id: string;
  label: string;
}

/** TTS bằng Web Speech API. Chỉ bắt đầu sau thao tác của người dùng (BR-25). */
export function useSpeech() {
  const [supported, setSupported] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [paused, setPaused] = useState(false);
  const [rate, setRateState] = useState(1);
  const [voices, setVoices] = useState<SpeechVoiceOption[]>([]);
  const [selectedVoiceId, setSelectedVoiceId] = useState("auto");
  const [sentences, setSentences] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const enabledRef = useRef(false);
  const rateRef = useRef(1);
  const selectedVoiceRef = useRef("auto");
  const consumedRef = useRef(0);
  const queueRef = useRef<string[]>([]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    setSupported(true);

    const syncVoices = () => {
      const all = window.speechSynthesis.getVoices();
      const viVoices = all.filter((v) => v.lang.toLowerCase().startsWith("vi"));
      const pool = viVoices.length > 0 ? viVoices : all.slice(0, 6);
      setVoices(
        pool.map((v) => ({
          id: v.voiceURI,
          label: `${v.name} (${v.lang})`,
        })),
      );
    };

    syncVoices();
    window.speechSynthesis.addEventListener?.("voiceschanged", syncVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.("voiceschanged", syncVoices);
      window.speechSynthesis.cancel();
    };
  }, []);

  const pickVoice = useCallback(() => {
    const all = window.speechSynthesis.getVoices();
    if (selectedVoiceRef.current !== "auto") {
      const matched = all.find((v) => v.voiceURI === selectedVoiceRef.current);
      if (matched) return matched;
    }
    return all.find((v) => v.lang.toLowerCase().startsWith("vi")) ?? null;
  }, []);

  const speakSentenceAt = useCallback(
    (rawSentence: string, index: number) => {
      const cleaned = cleanForSpeech(rawSentence);
      if (!cleaned) return;
      const u = new SpeechSynthesisUtterance(cleaned);
      u.lang = "vi-VN";
      u.rate = rateRef.current;
      const voice = pickVoice();
      if (voice) u.voice = voice;

      u.onstart = () => setActiveIndex(index);
      u.onend = () => {
        setActiveIndex((cur) => (cur === index ? -1 : cur));
      };
      window.speechSynthesis.speak(u);
    },
    [pickVoice],
  );

  const enqueueSentences = useCallback(
    (newOnes: string[]) => {
      if (newOnes.length === 0) return;
      const startIndex = queueRef.current.length;
      queueRef.current = [...queueRef.current, ...newOnes];
      setSentences(queueRef.current);
      newOnes.forEach((s, offset) => speakSentenceAt(s, startIndex + offset));
    },
    [speakSentenceAt],
  );

  /** Gọi mỗi khi text stream tăng. Chỉ đọc các câu đã hoàn chỉnh (BR-24). */
  const feed = useCallback(
    (text: string, final: boolean) => {
      if (!enabledRef.current) return;
      const { sentences: nextBatch, next } = takeSentences(text, consumedRef.current, final);
      consumedRef.current = next;
      enqueueSentences(nextBatch);
    },
    [enqueueSentences],
  );

  /** Bắt đầu đọc từ đầu — bắt buộc gọi từ thao tác bấm nút của người dùng (BR-25). */
  const start = useCallback(
    (text: string, final: boolean) => {
      if (!supported) return;
      window.speechSynthesis.cancel();
      enabledRef.current = true;
      consumedRef.current = 0;
      queueRef.current = [];
      setSentences([]);
      setActiveIndex(-1);
      setEnabled(true);
      setPaused(false);
      feed(text, final);
    },
    [feed, supported],
  );

  const stop = useCallback(() => {
    if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    enabledRef.current = false;
    setEnabled(false);
    setPaused(false);
    setActiveIndex(-1);
  }, []);

  const togglePause = useCallback(() => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    if (synth.paused) {
      synth.resume();
      setPaused(false);
    } else {
      synth.pause();
      setPaused(true);
    }
  }, [supported]);

  /** Tua lại 1 câu (US-24). */
  const rewindOne = useCallback(() => {
    if (!supported || queueRef.current.length === 0) return;
    const target = Math.max(0, (activeIndex > 0 ? activeIndex : queueRef.current.length - 1) - 1);
    window.speechSynthesis.cancel();
    setPaused(false);
    for (let i = target; i < queueRef.current.length; i++) {
      speakSentenceAt(queueRef.current[i], i);
    }
  }, [activeIndex, speakSentenceAt, supported]);

  const setRate = useCallback((r: number) => {
    rateRef.current = r;
    setRateState(r);
  }, []);

  const setVoiceId = useCallback((voiceId: string) => {
    selectedVoiceRef.current = voiceId;
    setSelectedVoiceId(voiceId);
  }, []);

  const reset = useCallback(() => {
    if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    consumedRef.current = 0;
    queueRef.current = [];
    setSentences([]);
    setActiveIndex(-1);
    setPaused(false);
  }, []);

  return {
    supported,
    enabled,
    paused,
    rate,
    voices,
    selectedVoiceId,
    sentences,
    activeIndex,
    setRate,
    setVoiceId,
    start,
    stop,
    togglePause,
    rewindOne,
    feed,
    reset,
  };
}
