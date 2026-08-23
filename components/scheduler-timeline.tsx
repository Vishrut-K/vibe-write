'use client';

import { ScheduledDispatch } from '@/lib/types/signal-forge';
import { Calendar, CheckCircle, Clock, ShieldCheck, Terminal } from 'lucide-react';

interface SchedulerTimelineProps {
  dispatches: ScheduledDispatch[];
  theme: 'dark' | 'light';
}

export function SchedulerTimeline({ dispatches, theme }: SchedulerTimelineProps) {
  const isDark = theme === 'dark';

  if (dispatches.length === 0) {
    return null;
  }

  return (
    <div className="impeccable-card rounded-2xl p-5 space-y-4">
      {/* Header */}
      <div
        className={`flex items-center justify-between pb-3 border-b ${
          isDark ? 'border-white/10' : 'border-[#d2c6b4]/80'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div
            className={`p-2 rounded-xl border ${
              isDark
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                : 'bg-emerald-100 text-emerald-800 border-emerald-300'
            }`}
          >
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-bold text-heading text-sm tracking-tight">4. Daily Dispatch Queue</h2>
            <p className="text-xs text-body">Fixed daily slots registered via Swytchcode Google Calendar API</p>
          </div>
        </div>

        <div
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono font-bold ${
            isDark
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
              : 'bg-emerald-100 border-emerald-300 text-emerald-900'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Swytchcode Guard Active</span>
        </div>
      </div>

      {/* Dispatches List */}
      <div className="space-y-3">
        {dispatches.map((dispatch) => (
          <div
            key={dispatch.id}
            className={`p-4 rounded-xl border text-xs space-y-3 ${
              isDark
                ? 'bg-[#08090a]/80 border-emerald-500/30'
                : 'bg-[#fcfaf5] border-emerald-600/30 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={`p-1 rounded-lg ${
                    isDark ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                </span>
                <span className="font-bold text-heading text-sm">{dispatch.trendTitle}</span>
              </div>
              <span
                className={`text-[11px] font-mono flex items-center gap-1 px-2.5 py-1 rounded-lg border ${
                  isDark
                    ? 'text-slate-300 bg-[#0f1012] border-white/10'
                    : 'text-[#44403c] bg-[#f5f0e6] border-[#d2c6b4]'
                }`}
              >
                <Clock className={`w-3 h-3 ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`} />
                Slot: {dispatch.scheduledTime}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              <div
                className={`p-2.5 rounded-lg border ${
                  isDark
                    ? 'bg-[#0f1012]/80 border-white/10 text-slate-300'
                    : 'bg-[#f5f0e6] border-[#e7dfd3] text-[#292524]'
                }`}
              >
                <span className="text-body block text-[10px] uppercase font-mono font-semibold">Target Channel:</span>
                <span
                  className={`font-bold capitalize ${
                    isDark ? 'text-emerald-400' : 'text-emerald-800'
                  }`}
                >
                  {dispatch.channel}
                </span>
              </div>

              <div
                className={`p-2.5 rounded-lg border ${
                  isDark
                    ? 'bg-[#0f1012]/80 border-white/10 text-slate-300'
                    : 'bg-[#f5f0e6] border-[#e7dfd3] text-[#292524]'
                }`}
              >
                <span className="text-body block text-[10px] uppercase font-mono font-semibold">
                  Swytchcode Tool Canonical ID:
                </span>
                <span className="font-mono text-heading">{dispatch.swytchcodeToolId}</span>
              </div>
            </div>

            {/* Audit Trail Log */}
            <div
              className={`p-3 rounded-lg border font-mono text-[11px] space-y-1 ${
                isDark
                  ? 'bg-[#0f1012]/90 border-white/10 text-slate-300'
                  : 'bg-[#f5f0e6] border-[#e7dfd3] text-[#1c1917]'
              }`}
            >
              <div className="flex items-center gap-1.5 text-body text-[10px] uppercase font-bold mb-1">
                <Terminal className={`w-3.5 h-3.5 ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`} />
                Swytchcode Execution Audit Log:
              </div>
              {dispatch.auditTrail.map((log, idx) => (
                <p key={idx} className="text-heading">
                  {log}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
