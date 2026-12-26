"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "theme";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  // 마운트 후 현재 적용된 테마를 읽어 아이콘 상태를 맞춘다.
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    } catch {
      // 저장이 막힌 환경(사생활 보호 모드 등)에서는 무시한다.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
      className="rounded-full border border-gray-200 bg-white p-2 text-lg leading-none shadow-sm transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900"
    >
      {/* 마운트 전에는 아이콘을 비워 깜빡임과 hydration 불일치를 막는다 */}
      <span aria-hidden>{mounted ? (isDark ? "☀️" : "🌙") : ""}</span>
    </button>
  );
}
