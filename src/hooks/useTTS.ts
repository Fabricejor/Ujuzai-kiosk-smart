"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Language } from "./useTranslation";

export const useTTS = (language: Language) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      synthRef.current = window.speechSynthesis;
    }
  }, []);

  const speak = useCallback((text: string) => {
    if (!synthRef.current) return;

    synthRef.current.cancel(); // Stop any current speech

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Map internal language to standard locale
    const localeMap: Record<Language, string> = {
        fr: "fr-FR",
        en: "en-US",
        wo: "fr-FR" // Fallback to French for Wolof since most TTS engines don't support Wolof natively
    };

    utterance.lang = localeMap[language];
    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    synthRef.current.speak(utterance);
  }, [language]);

  const stop = useCallback(() => {
    if (synthRef.current) {
        synthRef.current.cancel();
        setIsSpeaking(false);
    }
  }, []);

  return { speak, stop, isSpeaking };
};
