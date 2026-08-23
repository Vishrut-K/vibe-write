'use client';

import { Search, Sparkles, RefreshCw, Zap, Radio, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  mode: 'ps1' | 'ps2';
  onChangeMode: (mode: 'ps1' | 'ps2') => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onResetDemo?: () => void;
}

export function Header({ mode, onChangeMode, theme, onToggleTheme, onResetDemo }: HeaderProps) {
  const isDark = theme === 'dark';

  return (
    <header className="header-surface backdrop-blur-md sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Brand Mark S. */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3.5">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center font-heading font-black text-lg transition-colors ${
                isDark ? 'bg-white text-black' : 'bg-[#111111] text-white'
              }`}
            >
              S.
            </div>
            <div className="flex flex-col">
              <span
                className={`font-heading font-black text-lg tracking-tight leading-none ${
                  isDark ? 'text-white' : 'text-[#111111]'
                }`}
              >
                Signal Forge
              </span>
              <span className="text-[11px] font-mono text-[#888888] tracking-wider uppercase mt-0.5">
                Content Engine
              </span>
            </div>
          </div>

          {/* Clean Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold">
            <button
              onClick={() => onChangeMode('ps1')}
              className={`transition-all flex items-center gap-2 py-2 px-1 ${
                mode === 'ps1'
                  ? isDark
                    ? 'text-white border-b-2 border-white font-bold'
                    : 'text-[#111111] border-b-2 border-[#111111] font-bold'
                  : isDark
                  ? 'text-[#888888] hover:text-white'
                  : 'text-[#666666] hover:text-[#111111]'
              }`}
            >
              <Radio className="w-4 h-4" />
              <span>Live Intelligence</span>
            </button>

            <button
              onClick={() => onChangeMode('ps2')}
              className={`transition-all flex items-center gap-2 py-2 px-1 ${
                mode === 'ps2'
                  ? isDark
                    ? 'text-white border-b-2 border-white font-bold'
                    : 'text-[#111111] border-b-2 border-[#111111] font-bold'
                  : isDark
                  ? 'text-[#888888] hover:text-white'
                  : 'text-[#666666] hover:text-[#111111]'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Repurposing Studio</span>
            </button>
          </nav>
        </div>

        {/* Center Search Input */}
        <div className="hidden md:flex flex-1 max-w-sm items-center relative">
          <Search className="w-4 h-4 text-[#888888] absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            readOnly
            value="Search trends, vectors, and transcripts..."
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-xs focus:outline-none cursor-default font-normal transition-colors ${
              isDark
                ? 'bg-[#181a1f] border border-[#272930] text-[#999999]'
                : 'bg-[#e5e7eb]/80 border border-[#d8dae0] text-[#555555]'
            }`}
          />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3.5">
          {/* Swytchcode Status Pill */}
          <div
            className={`hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors ${
              isDark
                ? 'bg-[#181a1f] border border-[#272930] text-[#cccccc]'
                : 'bg-white border border-[#e2e4ea] text-[#333333] shadow-xs'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" />
            <span className="text-[#888888]">Swytchcode:</span>
            <span className={`font-bold ${isDark ? 'text-white' : 'text-[#111111]'}`}>142ms</span>
          </div>

          {/* Theme Toggle (Light / Dark) */}
          <button
            onClick={onToggleTheme}
            className={`p-2.5 rounded-xl border transition-colors ${
              isDark
                ? 'bg-[#181a1f] border-[#272930] text-amber-400 hover:text-amber-300 hover:border-[#3a3d47]'
                : 'bg-white border-[#d8dae0] text-[#555555] hover:text-[#111111] hover:border-[#111111] shadow-xs'
            }`}
            title={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Reset Demo */}
          {onResetDemo && (
            <button
              onClick={onResetDemo}
              className={`p-2.5 rounded-xl border transition-colors ${
                isDark
                  ? 'bg-[#181a1f] border-[#272930] text-[#888888] hover:text-white hover:border-[#3a3d47]'
                  : 'bg-white border-[#d8dae0] text-[#555555] hover:text-[#111111] hover:border-[#111111] shadow-xs'
              }`}
              title="Reset Demo Workflow"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
