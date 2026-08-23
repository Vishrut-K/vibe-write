'use client';

import { ScheduledDispatch } from '@/lib/types/signal-forge';
import { CheckCircle, Clock, ShieldCheck, Terminal } from 'lucide-react';

interface SchedulerTimelineProps {
  dispatches: ScheduledDispatch[];
}

export function SchedulerTimeline({ dispatches }: SchedulerTimelineProps) {
  if (dispatches.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6 pt-4">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#dedfe5] dark:border-[#25272e]">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#777777] font-bold block mb-1">
            Dispatch Queue
          </span>
          <h2 className="font-heading font-black text-3xl tracking-tight">
            Automated Distribution Calendar
          </h2>
        </div>

        <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300 shadow-xs">
          <ShieldCheck className="w-4 h-4" />
          <span>Swytchcode Guard Active</span>
        </div>
      </div>

      {/* Dispatches List */}
      <div className="space-y-4">
        {dispatches.map((dispatch) => (
          <div
            key={dispatch.id}
            className="p-7 rounded-2xl editorial-card text-sm space-y-5 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="p-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                  <CheckCircle className="w-4 h-4" />
                </span>
                <span className="font-heading font-bold text-lg">{dispatch.trendTitle}</span>
              </div>
              <span className="text-xs font-mono font-bold flex items-center gap-2 subtle-inset px-4 py-1.5 rounded-full">
                <Clock className="w-4 h-4" />
                Slot: {dispatch.scheduledTime}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="subtle-inset p-4 rounded-xl">
                <span className="opacity-60 block text-[11px] uppercase font-mono font-bold">
                  Target Social Channel:
                </span>
                <span className="font-bold capitalize text-sm mt-1 block">{dispatch.channel}</span>
              </div>

              <div className="subtle-inset p-4 rounded-xl">
                <span className="opacity-60 block text-[11px] uppercase font-mono font-bold">
                  Swytchcode Tool Canonical ID:
                </span>
                <span className="font-mono font-bold text-sm mt-1 block">{dispatch.swytchcodeToolId}</span>
              </div>
            </div>

            {/* Audit Log */}
            <div className="p-5 rounded-xl bg-[#0c0d0f] text-[#dcdfe6] border border-[#22242a] font-mono text-xs space-y-2">
              <div className="flex items-center gap-2 text-[#888888] text-[11px] uppercase font-bold mb-1">
                <Terminal className="w-4 h-4 text-emerald-400" />
                Swytchcode Execution Audit Log:
              </div>
              {dispatch.auditTrail.map((log, idx) => (
                <p key={idx} className="text-[#e8eaf0]">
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
