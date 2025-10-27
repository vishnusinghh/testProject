"use client";

import { useTheme } from '@/components/ThemeProvider';

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      title="Toggle dark mode"
      aria-pressed={theme === 'dark'}
      className={`px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-sm flex items-center gap-2 ${className}`}
    >
      <span className="sr-only">Toggle theme</span>
      <span aria-hidden>{theme === 'dark' ? '🌙' : '☀️'}</span>
      <span className="text-xs text-gray-600 dark:text-gray-300">{theme === 'dark' ? 'Dark' : 'Light'}</span>
    </button>
  );
}
