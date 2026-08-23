'use client';

import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function ThemeToggle({ theme, onToggleTheme }: ThemeToggleProps) {
  return (
    <button
      onClick={onToggleTheme}
      className={`px-3 py-1.5 rounded-xl flex items-center gap-2 border text-xs font-semibold transition-all ${
        theme === 'dark'
          ? 'bg-[#0f1012] border-white/10 text-slate-200 hover:border-orange-500/40 hover:text-orange-400'
          : 'bg-[#fcfaf5] border-[#d2c6b4] text-[#1c1917] hover:border-[#c85a32] hover:text-[#c85a32] shadow-sm'
      }`}
      title={theme === 'dark' ? 'Switch to Neo-Mirai Paper Theme' : 'Switch to Linear Jet Black Theme'}
    >
      {theme === 'dark' ? (
        <>
          <Moon className="w-3.5 h-3.5 text-orange-400" />
          <span>Linear Dark</span>
        </>
      ) : (
        <>
          <Sun className="w-3.5 h-3.5 text-[#c85a32]" />
          <span>Neo-Mirai Paper</span>
        </>
      )}
    </button>
  );
}
