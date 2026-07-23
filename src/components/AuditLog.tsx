import React from 'react';
import { AuditLogEntry } from '../types';
import { CheckCircle2, Clock, ListChecks } from 'lucide-react';

interface AuditLogProps {
  logs: AuditLogEntry[];
}

const AuditLog: React.FC<AuditLogProps> = ({ logs }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <ListChecks className="w-4 h-4 text-blue-600" />
          <span>Execution Audit Log</span>
        </h3>
        <span className="text-xs font-mono text-slate-400">Timestamped Trail</span>
      </div>

      <div className="relative pl-6 border-l-2 border-slate-200 space-y-4 my-2">
        {logs.map((log, idx) => (
          <div key={log.id || idx} className="relative group">
            {/* Timeline Icon Node */}
            <div className="absolute -left-[31px] top-0.5 bg-white rounded-full p-0.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 bg-white rounded-full" />
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-bold text-slate-900">{log.stepName}</span>
              <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1 shrink-0">
                <Clock className="w-3 h-3" />
                <span>{log.timestamp}</span>
              </span>
            </div>

            <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{log.details}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AuditLog;
