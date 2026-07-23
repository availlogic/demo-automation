import React from 'react';
import { ClassificationResult } from '../types';
import { Tag, Building2, Heart, AlertOctagon, Target, Percent } from 'lucide-react';

interface ClassificationCardProps {
  result: ClassificationResult;
}

const ClassificationCard: React.FC<ClassificationCardProps> = ({ result }) => {
  const getPriorityBadgeClass = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-500 text-white font-bold';
      case 'high':
        return 'bg-orange-500 text-white font-bold';
      case 'medium':
        return 'bg-amber-500 text-white font-bold';
      default:
        return 'bg-slate-500 text-white font-semibold';
    }
  };

  const getSentimentBadgeClass = (sentiment: string) => {
    switch (sentiment) {
      case 'angry':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'frustrated':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'positive':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <Target className="w-4 h-4 text-blue-600" />
          <span>AI Classification Metadata</span>
        </h3>
        <span className="text-xs font-mono font-semibold text-slate-400">
          JSON Schema v1.0
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {/* Intent Badge */}
        <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
          <span className="text-[11px] font-semibold text-slate-500 block mb-1">Extracted Intent</span>
          <span className="text-xs font-bold text-slate-900 block truncate" title={result.intent}>
            {result.intent}
          </span>
        </div>

        {/* Confidence Score */}
        <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
          <span className="text-[11px] font-semibold text-slate-500 block mb-1 flex items-center gap-1">
            <Percent className="w-3 h-3 text-blue-600" />
            <span>Confidence Score</span>
          </span>
          <span className="text-xs font-mono font-bold text-blue-700 block">
            {result.confidenceScore}%
          </span>
        </div>

        {/* Priority Badge */}
        <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
          <span className="text-[11px] font-semibold text-slate-500 block mb-1 flex items-center gap-1">
            <AlertOctagon className="w-3 h-3 text-orange-500" />
            <span>Priority Level</span>
          </span>
          <span
            className={`inline-block text-[10px] uppercase tracking-wider px-2 py-0.5 rounded ${getPriorityBadgeClass(
              result.priority
            )}`}
          >
            {result.priority.toUpperCase()}
          </span>
        </div>

        {/* Sentiment State */}
        <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
          <span className="text-[11px] font-semibold text-slate-500 block mb-1 flex items-center gap-1">
            <Heart className="w-3 h-3 text-rose-500" />
            <span>Sentiment State</span>
          </span>
          <span
            className={`inline-block text-[11px] font-medium capitalize px-2 py-0.5 rounded border ${getSentimentBadgeClass(
              result.sentiment
            )}`}
          >
            {result.sentiment}
          </span>
        </div>

        {/* Department Target */}
        <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
          <span className="text-[11px] font-semibold text-slate-500 block mb-1 flex items-center gap-1">
            <Building2 className="w-3 h-3 text-indigo-600" />
            <span>Target Department</span>
          </span>
          <span className="text-xs font-semibold text-slate-900 block truncate">
            {result.department}
          </span>
        </div>

        {/* Keyword Tags */}
        <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl col-span-2 sm:col-span-1">
          <span className="text-[11px] font-semibold text-slate-500 block mb-1 flex items-center gap-1">
            <Tag className="w-3 h-3 text-slate-400" />
            <span>Keyword Tags</span>
          </span>
          <div className="flex flex-wrap gap-1">
            {result.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-[10px] bg-slate-200 text-slate-700 font-medium px-1.5 py-0.5 rounded"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassificationCard;
