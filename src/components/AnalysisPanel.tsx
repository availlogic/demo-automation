import React from 'react';
import { ClassificationResult, AuditLogEntry, ExecutionStatus } from '../types';
import ClassificationCard from './ClassificationCard';
import SuggestedReply from './SuggestedReply';
import AuditLog from './AuditLog';
import RateLimitBanner from './RateLimitBanner';
import { Bot, AlertCircle, Loader2 } from 'lucide-react';

interface AnalysisPanelProps {
  result: ClassificationResult | null;
  auditLogs: AuditLogEntry[];
  status: ExecutionStatus;
  rateLimited: boolean;
  errorMessage?: string;
  retryAfter?: number;
}

const AnalysisPanel: React.FC<AnalysisPanelProps> = ({
  result,
  auditLogs,
  status,
  rateLimited,
  errorMessage,
  retryAfter,
}) => {
  return (
    <div className="space-y-4">
      {/* Rate Limit Alert */}
      {rateLimited && <RateLimitBanner retryAfter={retryAfter} />}

      {/* Error Message */}
      {status === 'error' && !rateLimited && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center gap-3 text-red-800 text-xs">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
          <div>
            <span className="font-bold block">Execution Error</span>
            <span>{errorMessage || 'Failed to complete classification run. Please try again.'}</span>
          </div>
        </div>
      )}

      {/* Loading Skeleton / Animation */}
      {status === 'loading' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center mx-auto text-blue-600 animate-pulse">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-800">Processing Email via Anthropic LLM...</h4>
            <p className="text-xs text-slate-500">
              Extracting intent parameters, calculating sentiment state, and drafting response...
            </p>
          </div>
        </div>
      )}

      {/* Idle / Placeholder State */}
      {status === 'idle' && !result && !rateLimited && (
        <div className="bg-white border border-slate-200 border-dashed rounded-2xl p-10 text-center space-y-3 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
            <Bot className="w-6 h-6" />
          </div>
          <div className="max-w-md mx-auto space-y-1">
            <h4 className="text-sm font-extrabold text-slate-800">AI Triage & Routing Results</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Select an email scenario or write custom text, then click <strong className="text-blue-600 font-semibold">"Run AI Automation"</strong> to see live classification metadata, suggested reply, and execution audit log.
            </p>
          </div>
        </div>
      )}

      {/* Success Results View */}
      {result && status === 'success' && (
        <div className="space-y-4 transition-all duration-500 ease-in-out">
          <ClassificationCard result={result} />
          <SuggestedReply replyText={result.suggestedReply} reasoning={result.reasoning} />
          {auditLogs.length > 0 && <AuditLog logs={auditLogs} />}
        </div>
      )}
    </div>
  );
};

export default AnalysisPanel;
