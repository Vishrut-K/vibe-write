'use client';

import { Search, Sparkles, RefreshCw, Zap } from 'lucide-react';

interface HeaderProps {
  mode: 'ps1' | 'ps2';
  onChangeMode: (mode: 'ps1' | 'ps2') => void;
  onResetDemo?: () => void;
}

export function Header({ mode, onChangeMode, onResetDemo }: HeaderProps) {
  return (
    <header className="border-b border-[#dfdfdf] bg-[#ebebeb]/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Awwwards Iconic Brand Mark */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="font-heading font-black text-2xl text-[#111111] tracking-tighter">
              W.
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#666666] hidden sm:inline">
              Signal Forge
            </span>
          </div>

          {/* Top Nav Links */}
          <nav className="hidden lg:flex items-center gap-5 text-xs font-medium text-[#444444]">
            <button
              onClick={() => onChangeMode('ps1')}
              className={`transition-colors flex items-center gap-1.5 py-1 ${
                mode === 'ps1'
                  ? 'text-[#111111] font-bold border-b-2 border-[#111111]'
                  : 'hover:text-[#111111]'
              }`}
            >
              <span>Signals (PS1)</span>
              <span className="text-[10px] bg-[#dfdfdf] px-1.5 py-0.2 rounded font-mono">Radar</span>
            </button>

            <button
              onClick={() => onChangeMode('ps2')}
              className={`transition-colors flex items-center gap-1.5 py-1 ${
                mode === 'ps2'
                  ? 'text-[#111111] font-bold border-b-2 border-[#111111]'
                  : 'hover:text-[#111111]'
              }`}
            >
              <Sparkles className="w-3 h-3 text-[#c85a32]" />
              <span>Studio (PS2)</span>
              <span className="text-[10px] bg-[#111111] text-white px-1.5 py-0.2 rounded font-mono">New</span>
            </button>
          </nav>
        </div>

        {/* Center Search Bar (Awwwards Style) */}
        <div className="hidden md:flex flex-1 max-w-xs items-center relative">
          <Search className="w-3.5 h-3.5 text-[#888888] absolute left-3 pointer-events-none" />
          <input
            type="text"
            readOnly
            value="Search by Inspiration or Signal..."
            className="w-full pl-8 pr-4 py-1.5 rounded-lg bg-[#dedede]/60 border border-[#d2d2d2] text-xs text-[#555555] focus:outline-none cursor-default font-normal"
          />
        </div>

        {/* Right Actions (Awwwards Style) */}
        <div className="flex items-center gap-3">
          {/* Swytchcode Status Pill */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#dedede] text-[11px] font-mono text-[#333333] shadow-xs">
            <Zap className="w-3 h-3 text-emerald-600 fill-emerald-600" />
            <span>Swytchcode:</span>
            <span className="font-bold text-[#111111]">142ms</span>
          </div>

          <button
            onClick={() => onChangeMode(mode === 'ps1' ? 'ps2' : 'ps1')}
            className="px-3.5 py-1.5 rounded-lg bg-[#181818] text-white text-xs font-semibold hover:bg-black transition-colors shadow-xs"
          >
            {mode === 'ps1' ? 'Switch to PS2 Studio' : 'Switch to PS1 Radar'}
          </button>

          {onResetDemo && (
            <button
              onClick={onResetDemo}
              className="p-2 rounded-lg border border-[#d5d5d5] bg-white text-[#555555] hover:text-[#111111] hover:border-[#111111] transition-colors"
              title="Reset Demo Workflow"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
