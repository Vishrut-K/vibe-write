'use client';

import { RefreshCw, Command, Layers } from 'lucide-react';

interface HeaderProps {
  onResetDemo?: () => void;
}

export function Header({ onResetDemo }: HeaderProps) {
  return (
    <header className="border-b border-[#22242a] bg-[#08090a]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Linear Style Brand */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-[#f7f8f8] flex items-center justify-center text-[#08090a] font-bold shadow-sm">
            <Layers className="w-4 h-4 stroke-[2.5]" />
          </div>
          <div className="flex items-center gap-2.5">
            <span className="font-semibold text-sm text-[#f7f8f8] tracking-tight">Signal Forge</span>
            <span className="text-[11px] font-mono text-[#8a8f98] bg-[#141519] px-2 py-0.5 rounded border border-[#22242a]">
              Content Engine
            </span>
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
