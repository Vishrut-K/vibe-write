'use client';

import { ScheduledDispatch } from '@/lib/types/signal-forge';
import { Calendar, CheckCircle, Clock, ShieldCheck, Terminal } from 'lucide-react';

interface SchedulerTimelineProps {
  dispatches: ScheduledDispatch[];
}

export function SchedulerTimeline({ dispatches }: SchedulerTimelineProps) {
  if (dispatches.length === 0) {
    return null;
  }

  return (
    <div className="impeccable-glass rounded-2xl p-5 shadow-2xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-bold text-slate-100 text-sm tracking-tight">4. Daily Dispatch Queue</h2>
            <p className="text-xs text-slate-400">Fixed daily slots registered via Swytchcode Google Calendar API</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400 font-bold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Swytchcode Guard Active</span>
        </div>
      </div>

      {/* Dispatches List */}
      <div className="space-y-3">
        {dispatches.map((dispatch) => (
          <div
            key={dispatch.id}
            className="p-4 rounded-xl bg-slate-950/80 border border-emerald-500/30 text-xs space-y-3 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-lg bg-emerald-500/20 text-emerald-400">
                  <CheckCircle className="w-4 h-4" />
                </span>
                <span className="font-bold text-slate-100 text-sm">{dispatch.trendTitle}</span>
              </div>
              <span className="text-[11px] font-mono text-slate-300 flex items-center gap-1 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">
                <Clock className="w-3 h-3 text-emerald-400" />
                Slot: {dispatch.scheduledTime}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 text-slate-300">
                <span className="text-slate-400 block text-[10px] uppercase font-mono font-semibold">Target Channel:</span>
                <span className="font-bold text-emerald-400 capitalize">{dispatch.channel}</span>
              </div>
              <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 text-slate-300">
                <span className="text-slate-400 block text-[10px] uppercase font-mono font-semibold">Swytchcode Tool Canonical ID:</span>
                <span className="font-mono text-slate-200">{dispatch.swytchcodeToolId}</span>
              </div>
            </div>

            {/* Audit Trail Log */}
            <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800/90 font-mono text-[11px] text-slate-300 space-y-1">
              <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-bold mb-1">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                Swytchcode Execution Audit Log:
              </div>
              {dispatch.auditTrail.map((log, idx) => (
                <p key={idx} className="text-slate-300">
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
