import { AuditLogEntry } from '../types';

export function generateAuditLog(totalDurationMs: number = 1500): AuditLogEntry[] {
  const t0 = 0;
  const t1 = Math.round(totalDurationMs * 0.25);
  const t2 = Math.round(totalDurationMs * 0.5);
  const t3 = Math.round(totalDurationMs);

  const formatTs = (ms: number) => {
    const seconds = (ms / 1000).toFixed(2);
    return `00:${seconds.padStart(5, '0')}s`;
  };

  return [
    {
      id: 'step-1',
      timestamp: formatTs(t0),
      elapsedMs: t0,
      stepName: 'Email Ingestion & Validation',
      details: 'Payload validated, character length checked, rate limit cleared.',
      status: 'completed',
    },
    {
      id: 'step-2',
      timestamp: formatTs(t1),
      elapsedMs: t1,
      stepName: 'LLM Classification & Sentiment Extraction',
      details: 'Anthropic Claude model evaluated intent confidence and customer sentiment.',
      status: 'completed',
    },
    {
      id: 'step-3',
      timestamp: formatTs(t2),
      elapsedMs: t2,
      stepName: 'Department Routing & Priority Assignment',
      details: 'Rules engine evaluated priority rules and assigned target operational unit.',
      status: 'completed',
    },
    {
      id: 'step-4',
      timestamp: formatTs(t3),
      elapsedMs: t3,
      stepName: 'Contextual Draft Generation',
      details: 'Synthesised empathetic, context-aware email reply draft ready for review.',
      status: 'completed',
    },
  ];
}
