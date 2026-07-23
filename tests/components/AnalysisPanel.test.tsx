import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import AnalysisPanel from '../../src/components/AnalysisPanel';
import { ClassificationResult } from '../../src/types';
import { generateAuditLog } from '../../src/utils/auditLogBuilder';

describe('AnalysisPanel component', () => {
  const mockResult: ClassificationResult = {
    intent: 'Refund Request',
    confidenceScore: 94,
    priority: 'high',
    sentiment: 'frustrated',
    department: 'Customer Support',
    tags: ['refund', 'defective', 'urgent'],
    suggestedReply: 'Dear Sarah, We sincerely apologize for the damaged shipment...',
    reasoning: 'The customer requested a direct refund for a broken product delivered yesterday.',
  };

  const mockAuditLogs = generateAuditLog(1400);

  it('renders initial empty/placeholder state when result is null', () => {
    render(
      <AnalysisPanel
        result={null}
        auditLogs={[]}
        status="idle"
        rateLimited={false}
      />
    );

    expect(screen.getByText('AI Triage & Routing Results')).toBeInTheDocument();
    expect(
      screen.getByText(/Select an email scenario or write custom text/i)
    ).toBeInTheDocument();
  });

  it('renders classification badges, suggested reply, reasoning, and audit logs when result is present', () => {
    render(
      <AnalysisPanel
        result={mockResult}
        auditLogs={mockAuditLogs}
        status="success"
        rateLimited={false}
      />
    );

    expect(screen.getByText('Refund Request')).toBeInTheDocument();
    expect(screen.getByText('94%')).toBeInTheDocument();
    expect(screen.getByText('HIGH')).toBeInTheDocument();
    expect(screen.getByText('frustrated')).toBeInTheDocument();
    expect(screen.getByText('Customer Support')).toBeInTheDocument();

    expect(screen.getByText(/defective/i)).toBeInTheDocument();
    expect(screen.getByText(mockResult.suggestedReply)).toBeInTheDocument();
    expect(screen.getByText(mockResult.reasoning)).toBeInTheDocument();

    expect(screen.getByText('Email Ingestion & Validation')).toBeInTheDocument();
    expect(screen.getByText('Contextual Draft Generation')).toBeInTheDocument();
  });

  it('handles copy to clipboard button click', async () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: {
        writeText: writeTextMock,
      },
    });

    render(
      <AnalysisPanel
        result={mockResult}
        auditLogs={mockAuditLogs}
        status="success"
        rateLimited={false}
      />
    );

    const copyButton = screen.getByRole('button', { name: /Copy Draft/i });
    fireEvent.click(copyButton);

    expect(writeTextMock).toHaveBeenCalledWith(mockResult.suggestedReply);
    expect(await screen.findByText('Copied!')).toBeInTheDocument();
  });
});
