'use client';

import { useState, useCallback, useEffect, useRef } from 'react';

interface TypingSpeedResult {
  wpm: number;
  normalizedSpeed: number; // 0 to 1
  isRedline: boolean;
  rpmValue: number; // 0 to 9000 (simulated RPM)
}

const REDLINE_WPM = 120;
const MAX_RPM = 9000;
const REDLINE_RPM = 7500;
const IDLE_RPM = 800;
const DECAY_RATE = 0.95; // WPM decay when not typing

export function useTypingSpeed(): TypingSpeedResult & {
  handleKeyPress: () => void;
  reset: () => void;
} {
  const [wpm, setWpm] = useState(0);
  const keystrokesRef = useRef<number[]>([]);
  const decayIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const calculateWPM = useCallback(() => {
    const now = Date.now();
    // Only count keystrokes from the last 5 seconds
    const recent = keystrokesRef.current.filter(t => now - t < 5000);
    keystrokesRef.current = recent;

    if (recent.length < 2) return 0;

    const timeSpan = (recent[recent.length - 1] - recent[0]) / 1000; // seconds
    if (timeSpan === 0) return 0;

    // Average 5 chars per word
    const chars = recent.length;
    const words = chars / 5;
    const minutes = timeSpan / 60;

    return Math.round(words / minutes);
  }, []);

  const handleKeyPress = useCallback(() => {
    keystrokesRef.current.push(Date.now());
    const newWpm = calculateWPM();
    setWpm(newWpm);
  }, [calculateWPM]);

  const reset = useCallback(() => {
    keystrokesRef.current = [];
    setWpm(0);
  }, []);

  // Decay WPM when not typing
  useEffect(() => {
    decayIntervalRef.current = setInterval(() => {
      setWpm(prev => {
        if (prev <= 0) return 0;
        const now = Date.now();
        const recent = keystrokesRef.current.filter(t => now - t < 3000);
        if (recent.length === 0) {
          return Math.round(prev * DECAY_RATE);
        }
        return prev;
      });
    }, 200);

    return () => {
      if (decayIntervalRef.current) {
        clearInterval(decayIntervalRef.current);
      }
    };
  }, []);

  const normalizedSpeed = Math.min(wpm / REDLINE_WPM, 1);
  const isRedline = wpm >= REDLINE_WPM;
  const rpmValue = Math.max(
    IDLE_RPM,
    Math.min(IDLE_RPM + (normalizedSpeed * (MAX_RPM - IDLE_RPM)), MAX_RPM)
  );

  return {
    wpm,
    normalizedSpeed,
    isRedline,
    rpmValue,
    handleKeyPress,
    reset,
  };
}
