import React, { useState } from 'react';
import { EmailScenario, ClassificationResult, AuditLogEntry, ExecutionStatus } from './types';
import { SAMPLE_EMAILS } from './data/sampleEmails';
import { classifyEmail } from './utils/api';
import { generateAuditLog } from './utils/auditLogBuilder';
import { useIframeAutoHeight } from './hooks/useIframeAutoHeight';

import Topbar from './components/Topbar';
import IntroBanner from './components/IntroBanner';
import EmailInbox from './components/EmailInbox';
import AnalysisPanel from './components/AnalysisPanel';
import BottomCTA from './components/BottomCTA';

const App: React.FC = () => {
  useIframeAutoHeight();

  const [activeTab, setActiveTab] = useState<'sample' | 'custom'>('sample');
  const [selectedScenario, setSelectedScenario] = useState<EmailScenario | null>(SAMPLE_EMAILS[0]);
  const [customEmail, setCustomEmail] = useState({ sender: '', subject: '', body: '' });

  const [analysisResult, setAnalysisResult] = useState<ClassificationResult | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [status, setStatus] = useState<ExecutionStatus>('idle');
  const [rateLimited, setRateLimited] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [retryAfter, setRetryAfter] = useState<number | undefined>(undefined);

  const handleCustomEmailChange = (field: 'sender' | 'subject' | 'body', value: string) => {
    setCustomEmail((prev) => ({ ...prev, [field]: value }));
  };

  const handleRunAutomation = async () => {
    let emailContent = '';
    let emailSubject = '';
    let emailFrom = '';

    if (activeTab === 'sample' && selectedScenario) {
      emailContent = selectedScenario.body;
      emailSubject = selectedScenario.subject;
      emailFrom = `${selectedScenario.sender} <${selectedScenario.senderEmail}>`;
    } else {
      emailContent = customEmail.body;
      emailSubject = customEmail.subject;
      emailFrom = customEmail.sender;
    }

    if (!emailContent.trim()) {
      return;
    }

    setStatus('loading');
    setErrorMessage('');
    setRateLimited(false);

    const startTime = performance.now();
    const response = await classifyEmail({ emailContent, emailSubject, emailFrom });
    const elapsedMs = Math.round(performance.now() - startTime);

    if (response.success) {
      setAnalysisResult(response.data);
      const logs = generateAuditLog(response.processingTimeMs || elapsedMs || 1400);
      setAuditLogs(logs);
      setStatus('success');
    } else {
      if (response.retryAfter || response.error?.includes('Rate limit')) {
        setRateLimited(true);
        setRetryAfter(response.retryAfter);
      }
      setErrorMessage(response.error || 'Failed to process AI classification.');
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Topbar />

      <main className="flex-1">
        <IntroBanner />

        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Email Inbox & Workbench */}
            <div className="lg:col-span-5">
              <EmailInbox
                selectedScenario={selectedScenario}
                onSelectScenario={(s) => {
                  setSelectedScenario(s);
                  setActiveTab('sample');
                }}
                customEmail={customEmail}
                onCustomEmailChange={handleCustomEmailChange}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                onRunAutomation={handleRunAutomation}
                isLoading={status === 'loading'}
              />
            </div>

            {/* Right Column: AI Analysis Panel */}
            <div className="lg:col-span-7">
              <AnalysisPanel
                result={analysisResult}
                auditLogs={auditLogs}
                status={status}
                rateLimited={rateLimited}
                errorMessage={errorMessage}
                retryAfter={retryAfter}
              />
            </div>
          </div>
        </div>
      </main>

      <BottomCTA />
    </div>
  );
};

export default App;
