'use client';

import { Search, Sparkles, RefreshCw, Zap, Radio } from 'lucide-react';

interface HeaderProps {
  mode: 'ps1' | 'ps2';
  onChangeMode: (mode: 'ps1' | 'ps2') => void;
  onResetDemo?: () => void;
}

export function Header({ mode, onChangeMode, onResetDemo }: HeaderProps) {
  return (
    <header className="border-b border-[#e2e4e9] bg-[#f0f0f2]/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Brand Mark */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <span className="font-heading font-black text-2xl text-[#111111] tracking-tighter">
              W.
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-[#666666] hidden sm:inline">
              Signal Forge
            </span>
          </div>

          {/* Mode Switcher Tabs */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold">
            <button
              onClick={() => onChangeMode('ps1')}
              className={`transition-all flex items-center gap-2 py-1.5 px-1 ${
                mode === 'ps1'
                  ? 'text-[#111111] border-b-2 border-[#111111] font-bold'
                  : 'text-[#666666] hover:text-[#111111]'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              <span>Live Intelligence</span>
            </button>

            <button
              onClick={() => onChangeMode('ps2')}
              className={`transition-all flex items-center gap-2 py-1.5 px-1 ${
                mode === 'ps2'
                  ? 'text-[#111111] border-b-2 border-[#111111] font-bold'
                  : 'text-[#666666] hover:text-[#111111]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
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
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#e5e7eb]/80 border border-[#d8dae0] text-xs text-[#555555] focus:outline-none cursor-default font-normal shadow-2xs"
          />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Swytchcode Status Pill */}
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#e2e4e9] text-xs font-mono text-[#333333] shadow-xs">
            <Zap className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
            <span className="text-[#666666]">Swytchcode:</span>
            <span className="font-bold text-[#111111]">142ms</span>
          </div>

          <button
            onClick={() => onChangeMode(mode === 'ps1' ? 'ps2' : 'ps1')}
            className="px-4 py-2 rounded-xl bg-[#141416] text-white text-xs font-bold hover:bg-black transition-all shadow-xs"
          >
            {mode === 'ps1' ? 'Switch to Studio' : 'Switch to Intelligence'}
          </button>

          {onResetDemo && (
            <button
              onClick={onResetDemo}
              className="p-2.5 rounded-xl border border-[#d8dae0] bg-white text-[#555555] hover:text-[#111111] hover:border-[#111111] transition-colors shadow-xs"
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
