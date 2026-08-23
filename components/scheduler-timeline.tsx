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
    <div className="linear-card p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#22242a]">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-md bg-[#181a20] text-[#5e6ad2] border border-[#262933]">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-semibold text-[#f7f8f8] text-sm tracking-tight">Automated Dispatch Queue</h2>
            <p className="text-xs text-[#8a8f98]">Fixed daily slots registered via Swytchcode Google Calendar API</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#5e6ad2]/10 border border-[#5e6ad2]/20 text-xs font-mono text-[#5e6ad2] font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Swytchcode Guard Active</span>
        </div>
      </div>

      {/* Dispatches List */}
      <div className="space-y-3">
        {dispatches.map((dispatch) => (
          <div
            key={dispatch.id}
            className="p-4 rounded-lg bg-[#121317] border border-[#22242a] text-xs space-y-3 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <CheckCircle className="w-3.5 h-3.5" />
                </span>
                <span className="font-semibold text-[#f7f8f8] text-sm">{dispatch.trendTitle}</span>
              </div>
              <span className="text-[11px] font-mono text-[#8a8f98] flex items-center gap-1 bg-[#181920] px-2.5 py-1 rounded border border-[#262832]">
                <Clock className="w-3 h-3 text-[#5e6ad2]" />
                Slot: {dispatch.scheduledTime}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              <div className="bg-[#16171d] p-2.5 rounded border border-[#22242a] text-[#8a8f98]">
                <span className="text-[#626875] block text-[10px] uppercase font-mono font-semibold">Target Channel:</span>
                <span className="font-semibold text-[#5e6ad2] capitalize">{dispatch.channel}</span>
              </div>

              <div className="bg-[#16171d] p-2.5 rounded border border-[#22242a] text-[#8a8f98]">
                <span className="text-[#626875] block text-[10px] uppercase font-mono font-semibold">
                  Swytchcode Tool Canonical ID:
                </span>
                <span className="font-mono text-[#f7f8f8]">{dispatch.swytchcodeToolId}</span>
              </div>
            </div>

            {/* Audit Log */}
            <div className="p-3 rounded bg-[#101114] border border-[#22242a] font-mono text-[11px] text-[#8a8f98] space-y-1">
              <div className="flex items-center gap-1.5 text-[#8a8f98] text-[10px] uppercase font-bold mb-1">
                <Terminal className="w-3.5 h-3.5 text-[#5e6ad2]" />
                Swytchcode Execution Audit Log:
              </div>
              {dispatch.auditTrail.map((log, idx) => (
                <p key={idx} className="text-[#c8ccd4]">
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
