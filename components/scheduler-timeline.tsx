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
      <div className="flex items-center justify-between pb-3 border-b border-[#dedfe5]">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#777777] font-bold block mb-1">
            Dispatch Queue
          </span>
          <h2 className="font-heading font-black text-2xl text-[#111111] tracking-tight">
            Automated Distribution Calendar
          </h2>
        </div>

        <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-xs font-mono font-bold text-emerald-800 shadow-xs">
          <ShieldCheck className="w-4 h-4" />
          <span>Swytchcode Guard Active</span>
        </div>
      </div>

      {/* Dispatches List */}
      <div className="space-y-4">
        {dispatches.map((dispatch) => (
          <div
            key={dispatch.id}
            className="p-6 rounded-2xl bg-white border border-[#dedfe5] text-xs space-y-4 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="p-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <CheckCircle className="w-4 h-4" />
                </span>
                <span className="font-heading font-bold text-[#111111] text-base">{dispatch.trendTitle}</span>
              </div>
              <span className="text-xs font-mono font-bold text-[#444444] flex items-center gap-2 bg-[#f4f5f8] px-3.5 py-1.5 rounded-full border border-[#dedfe5]">
                <Clock className="w-4 h-4 text-[#111111]" />
                Slot: {dispatch.scheduledTime}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-[#f8f9fc] p-3.5 rounded-xl border border-[#e8ebf2] text-[#555555]">
                <span className="text-[#888888] block text-[10px] uppercase font-mono font-bold">
                  Target Social Channel:
                </span>
                <span className="font-bold text-[#111111] capitalize text-xs mt-1 block">{dispatch.channel}</span>
              </div>

              <div className="bg-[#f8f9fc] p-3.5 rounded-xl border border-[#e8ebf2] text-[#555555]">
                <span className="text-[#888888] block text-[10px] uppercase font-mono font-bold">
                  Swytchcode Tool Canonical ID:
                </span>
                <span className="font-mono font-bold text-[#111111] text-xs mt-1 block">{dispatch.swytchcodeToolId}</span>
              </div>
            </div>

            {/* Audit Log */}
            <div className="p-4 rounded-xl bg-[#141416] border border-[#2c2c30] font-mono text-[11px] text-[#cccccc] space-y-1.5">
              <div className="flex items-center gap-2 text-[#888888] text-[10px] uppercase font-bold mb-1">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                Swytchcode Execution Audit Log:
              </div>
              {dispatch.auditTrail.map((log, idx) => (
                <p key={idx} className="text-[#f0f0f4]">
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
