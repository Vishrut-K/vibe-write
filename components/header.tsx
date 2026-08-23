'use client';

import { RefreshCw, Command, Layers, Sparkles, Activity } from 'lucide-react';

interface HeaderProps {
  mode: 'ps1' | 'ps2';
  onChangeMode: (mode: 'ps1' | 'ps2') => void;
  onResetDemo?: () => void;
}

export function Header({ mode, onChangeMode, onResetDemo }: HeaderProps) {
  return (
    <header className="border-b border-[#22242a] bg-[#08090a]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Linear Style Brand */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#f7f8f8] flex items-center justify-center text-[#08090a] font-bold shadow-sm">
              <Layers className="w-4 h-4 stroke-[2.5]" />
            </div>
            <span className="font-semibold text-sm text-[#f7f8f8] tracking-tight">
              Signal Forge
            </span>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center gap-1 bg-[#101114] p-0.5 rounded-lg border border-[#22242a] text-xs font-medium">
            <button
              onClick={() => onChangeMode('ps1')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                mode === 'ps1'
                  ? 'bg-[#191a20] text-[#f7f8f8] border border-[#2e303a]'
                  : 'text-[#8a8f98] hover:text-[#f7f8f8]'
              }`}
            >
              <Activity className="w-3.5 h-3.5 text-[#5e6ad2]" />
              <span>PS1 Trend Engine</span>
            </button>

            <button
              onClick={() => onChangeMode('ps2')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                mode === 'ps2'
                  ? 'bg-[#191a20] text-[#f7f8f8] border border-[#2e303a]'
                  : 'text-[#8a8f98] hover:text-[#f7f8f8]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>PS2 Brand Studio</span>
            </button>
          </div>
        </div>

        {/* Status & Actions */}
        <div className="flex items-center gap-3">
          {/* Swytchcode Status */}
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#101114] border border-[#22242a] text-xs">
            <span className="w-2 h-2 rounded-full bg-[#5e6ad2] animate-pulse" />
            <span className="text-[#8a8f98]">Swytchcode Kernel:</span>
            <span className="font-mono text-[#f7f8f8] font-medium">v2.20.15</span>
          </div>

          {/* Keyboard Shortcut Pill */}
          <div className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#141519] border border-[#22242a] text-[11px] font-mono text-[#8a8f98]">
            <Command className="w-3 h-3" />
            <span>K</span>
          </div>

          {onResetDemo && (
            <button
              onClick={onResetDemo}
              className="p-1.5 rounded-md bg-[#101114] border border-[#22242a] hover:bg-[#191a1f] text-[#8a8f98] hover:text-[#f7f8f8] transition-colors"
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
