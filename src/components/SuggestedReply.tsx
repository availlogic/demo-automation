import React, { useState } from 'react';
import { Copy, Check, MessageSquareCode, Info } from 'lucide-react';

interface SuggestedReplyProps {
  replyText: string;
  reasoning: string;
}

const SuggestedReply: React.FC<SuggestedReplyProps> = ({ replyText, reasoning }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(replyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy draft:', err);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      {/* Section Title & Copy Button */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <MessageSquareCode className="w-4 h-4 text-blue-600" />
          <span>Suggested Reply Draft</span>
        </h3>
        <button
          type="button"
          onClick={handleCopy}
          id="btn-copy-draft"
          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
            copied
              ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-500" />
              <span>Copy Draft</span>
            </>
          )}
        </button>
      </div>

      {/* Reply Draft Content Box */}
      <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 text-xs md:text-sm text-slate-800 leading-relaxed font-sans whitespace-pre-wrap">
        {replyText}
      </div>

      {/* Reasoning Rationale */}
      {reasoning && (
        <div className="flex items-start gap-2 bg-blue-50/60 border border-blue-100 rounded-xl p-3 text-xs text-blue-900">
          <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold block mb-0.5">AI Classification Rationale:</span>
            <p className="text-blue-800 leading-normal">{reasoning}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuggestedReply;
