"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { MoodId } from "@/data/site-content";

export type ThemeMode = "light" | "dark";

interface ThemeMoodContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  mood: MoodId;
  setMood: (mood: MoodId) => void;
  reduceMotion: boolean;
  setReduceMotion: (val: boolean) => void;
}

const ThemeMoodContext = createContext<ThemeMoodContextValue>({
  theme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
  mood: "default",
  setMood: () => {},
  reduceMotion: false,
  setReduceMotion: () => {},
});

export function ThemeMoodProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [mood, setMoodState] = useState<MoodId>("default");
  const [reduceMotion, setReduceMotionState] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("cf-theme") as ThemeMode | null;
    if (savedTheme === "dark" || savedTheme === "light") {
      setThemeState(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }

    const savedMood = window.localStorage.getItem("cf-mood") as MoodId | null;
    if (savedMood) {
      setMoodState(savedMood);
      document.documentElement.setAttribute("data-mood", savedMood);
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const savedMotion = window.localStorage.getItem("cf-reduce-motion");
    if (savedMotion === "true" || (savedMotion === null && mq.matches)) {
      setReduceMotionState(true);
      document.documentElement.setAttribute("data-reduce-motion", "true");
    }
  }, []);

  const setTheme = (next: ThemeMode) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
    window.localStorage.setItem("cf-theme", next);
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const setMood = (next: MoodId) => {
    setMoodState(next);
    document.documentElement.setAttribute("data-mood", next);
    window.localStorage.setItem("cf-mood", next);
  };

  const setReduceMotion = (val: boolean) => {
    setReduceMotionState(val);
    document.documentElement.setAttribute("data-reduce-motion", String(val));
    window.localStorage.setItem("cf-reduce-motion", String(val));
  };

  return (
    <ThemeMoodContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        mood,
        setMood,
        reduceMotion,
        setReduceMotion,
      }}
    >
      {children}
    </ThemeMoodContext.Provider>
  );
}

export function useThemeMood() {
  return useContext(ThemeMoodContext);
}
