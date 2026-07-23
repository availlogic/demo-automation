import React from 'react';
import { EmailScenario } from '../types';
import { SAMPLE_EMAILS } from '../data/sampleEmails';
import EmailItem from './EmailItem';
import CustomEmailForm from './CustomEmailForm';
import { Play, Sparkles, Loader2, Inbox, Edit3 } from 'lucide-react';

interface EmailInboxProps {
  selectedScenario: EmailScenario | null;
  onSelectScenario: (scenario: EmailScenario) => void;
  customEmail: { sender: string; subject: string; body: string };
  onCustomEmailChange: (field: 'sender' | 'subject' | 'body', value: string) => void;
  activeTab: 'sample' | 'custom';
  onTabChange: (tab: 'sample' | 'custom') => void;
  onRunAutomation: () => void;
  isLoading: boolean;
}

const EmailInbox: React.FC<EmailInboxProps> = ({
  selectedScenario,
  onSelectScenario,
  customEmail,
  onCustomEmailChange,
  activeTab,
  onTabChange,
  onRunAutomation,
  isLoading,
}) => {
  const isCustomEmpty = activeTab === 'custom' && !customEmail.body.trim();
  const isDisabled = isLoading || isCustomEmpty;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
      {/* Header Tabs */}
      <div className="bg-slate-50 border-b border-slate-200 p-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 bg-slate-200/80 p-1 rounded-xl w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onTabChange('sample')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'sample'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            id="tab-sample"
          >
            <Inbox className="w-3.5 h-3.5" />
            <span>Sample Scenarios (6)</span>
          </button>

          <button
            type="button"
            onClick={() => onTabChange('custom')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'custom'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            id="tab-custom"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Write Custom Email</span>
          </button>
        </div>
      </div>

      {/* Tab Content Area */}
      <div className="p-4 flex-1 overflow-y-auto max-h-[600px] space-y-3">
        {activeTab === 'sample' ? (
          <div className="space-y-2.5" id="scenario-list">
            {SAMPLE_EMAILS.map((scenario) => (
              <EmailItem
                key={scenario.id}
                scenario={scenario}
                isSelected={selectedScenario?.id === scenario.id}
                onSelect={() => onSelectScenario(scenario)}
              />
            ))}
          </div>
        ) : (
          <CustomEmailForm
            sender={customEmail.sender}
            subject={customEmail.subject}
            body={customEmail.body}
            onChange={onCustomEmailChange}
          />
        )}
      </div>

      {/* Footer Action Button */}
      <div className="bg-slate-50 border-t border-slate-200 p-4">
        <button
          type="button"
          onClick={onRunAutomation}
          disabled={isDisabled}
          id="btn-run-automation"
          className={`w-full flex items-center justify-center gap-2.5 py-3 px-6 rounded-xl font-bold text-sm shadow-md transition-all ${
            isDisabled
              ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
              : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white hover:shadow-blue-200/50'
          }`}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              <span>Analysing...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>Run AI Automation</span>
              <Sparkles className="w-4 h-4 ml-1 opacity-80" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default EmailInbox;
