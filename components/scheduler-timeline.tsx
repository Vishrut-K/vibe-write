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
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-2 border-b border-[#dedede]">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#888888] font-bold block mb-0.5">
            04 / DISPATCH CALENDAR
          </span>
          <h2 className="font-heading font-black text-xl text-[#111111] uppercase tracking-tight">
            Automated Queue
          </h2>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-xs font-mono font-bold text-emerald-800 shadow-xs">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Swytchcode Guard Active</span>
        </div>
      </div>

      {/* Dispatches List */}
      <div className="space-y-3">
        {dispatches.map((dispatch) => (
          <div
            key={dispatch.id}
            className="p-5 rounded-2xl bg-white border border-[#dedede] text-xs space-y-3.5 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="p-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <CheckCircle className="w-4 h-4" />
                </span>
                <span className="font-heading font-bold text-[#111111] text-sm">{dispatch.trendTitle}</span>
              </div>
              <span className="text-xs font-mono font-bold text-[#444444] flex items-center gap-1.5 bg-[#f4f4f4] px-3 py-1 rounded-full border border-[#dedede]">
                <Clock className="w-3.5 h-3.5 text-[#111111]" />
                Slot: {dispatch.scheduledTime}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-[#f9f9f9] p-3 rounded-xl border border-[#e8e8e8] text-[#555555]">
                <span className="text-[#888888] block text-[10px] uppercase font-mono font-bold">
                  Target Social Channel:
                </span>
                <span className="font-bold text-[#111111] capitalize text-xs mt-0.5 block">{dispatch.channel}</span>
              </div>

              <div className="bg-[#f9f9f9] p-3 rounded-xl border border-[#e8e8e8] text-[#555555]">
                <span className="text-[#888888] block text-[10px] uppercase font-mono font-bold">
                  Swytchcode Tool Canonical ID:
                </span>
                <span className="font-mono font-bold text-[#111111] text-xs mt-0.5 block">{dispatch.swytchcodeToolId}</span>
              </div>
            </div>

            {/* Audit Log */}
            <div className="p-3.5 rounded-xl bg-[#181818] border border-[#2c2c2c] font-mono text-[11px] text-[#cccccc] space-y-1">
              <div className="flex items-center gap-1.5 text-[#888888] text-[10px] uppercase font-bold mb-1">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                Swytchcode Execution Audit Log:
              </div>
              {dispatch.auditTrail.map((log, idx) => (
                <p key={idx} className="text-[#f0f0f0]">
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
