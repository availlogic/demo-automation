import React from 'react';
import { EmailScenario } from '../types';
import { Mail, Clock } from 'lucide-react';

interface EmailItemProps {
  scenario: EmailScenario;
  isSelected: boolean;
  onSelect: () => void;
}

const EmailItem: React.FC<EmailItemProps> = ({ scenario, isSelected, onSelect }) => {
  const getPriorityBadgeClass = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'high':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'medium':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
        isSelected
          ? 'bg-blue-50/70 border-blue-600 shadow-sm ring-1 ring-blue-600'
          : 'bg-white border-slate-200 hover:border-blue-300 hover:bg-slate-50/60'
      }`}
      id={`scenario-${scenario.id}`}
    >
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2 overflow-hidden">
          <Mail className={`w-4 h-4 shrink-0 ${isSelected ? 'text-blue-600' : 'text-slate-400'}`} />
          <span className="font-semibold text-slate-900 text-sm truncate">{scenario.sender}</span>
        </div>
        <span
          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border shrink-0 ${getPriorityBadgeClass(
            scenario.expectedPriority
          )}`}
        >
          {scenario.expectedPriority}
        </span>
      </div>

      <h4 className="font-bold text-slate-900 text-sm mb-0.5">{scenario.title}</h4>
      <p className="font-medium text-slate-700 text-xs line-clamp-1 mb-1">Subject: {scenario.subject}</p>

      <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed mb-2">
        {scenario.body}
      </p>

      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-100">
        <span className="truncate">{scenario.senderEmail}</span>
        <div className="flex items-center gap-1 shrink-0">
          <Clock className="w-3 h-3" />
          <span>{scenario.timestamp}</span>
        </div>
      </div>
    </button>
  );
};

export default EmailItem;
