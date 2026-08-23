'use client';

import { Cpu, RefreshCw, Zap, Gauge } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';

interface HeaderProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onResetDemo?: () => void;
}

export function Header({ theme, onToggleTheme, onResetDemo }: HeaderProps) {
  const isDark = theme === 'dark';

  return (
    <header
      className={`border-b sticky top-0 z-50 transition-colors backdrop-blur-xl ${
        isDark ? 'border-white/10 bg-[#08090a]/90' : 'border-[#d2c6b4]/80 bg-[#f5f0e6]/90'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Header */}
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-lg ring-1 transition-all ${
              isDark
                ? 'bg-gradient-to-tr from-orange-500 via-amber-500 to-yellow-500 ring-white/20 text-slate-950 shadow-orange-500/20'
                : 'bg-[#c85a32] ring-[#c85a32]/30 text-[#f5f0e6] shadow-[#c85a32]/20'
            }`}
          >
            <Zap className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1
                className={`font-extrabold text-base tracking-tight ${
                  isDark ? 'text-slate-100' : 'text-[#1c1917]'
                }`}
              >
                Signal Forge
              </h1>
              <span
                className={`text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-full border ${
                  isDark
                    ? 'bg-orange-500/10 text-orange-400 border-orange-500/20'
                    : 'bg-[#c85a32]/10 text-[#c85a32] border-[#c85a32]/30'
                }`}
              >
                Impeccable Content Engine
              </span>
            </div>
            <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-[#786c5c]'}`}>
              Autonomous Trend Intelligence &amp; Daily Publisher
            </p>
          </div>
        </div>

        {/* Impeccable Scores & Controls */}
        <div className="flex items-center gap-3">
          {/* Latency Meter */}
          <div
            className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono ${
              isDark
                ? 'bg-[#0f1012] border-white/10 text-slate-300'
                : 'bg-[#fcfaf5] border-[#d2c6b4] text-[#44403c]'
            }`}
          >
            <Gauge className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-[#c85a32]'}`} />
            <span>Kernel Speed:</span>
            <span className={`font-bold ${isDark ? 'text-amber-400' : 'text-[#c85a32]'}`}>142ms</span>
          </div>

          {/* Swytchcode Active */}
          <div
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono ${
              isDark
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                : 'bg-emerald-600/10 border-emerald-600/30 text-emerald-800'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 animate-pulse" />
            <span>Swytchcode Kernel: v2.20.15</span>
          </div>

          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />

          {onResetDemo && (
            <button
              onClick={onResetDemo}
              className={`p-2 rounded-xl border transition-colors ${
                isDark
                  ? 'bg-[#0f1012] border-white/10 text-slate-400 hover:text-slate-200'
                  : 'bg-[#fcfaf5] border-[#d2c6b4] text-[#786c5c] hover:text-[#1c1917]'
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
