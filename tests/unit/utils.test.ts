import { describe, it, expect, vi, beforeEach } from 'vitest';
import { generateAuditLog } from '../../src/utils/auditLogBuilder';
import { classifyEmail } from '../../src/utils/api';
import { ClassificationResult } from '../../src/types';

describe('auditLogBuilder', () => {
  it('generates 4 sequential audit log steps with realistic timestamps', () => {
    const logs = generateAuditLog(1500);

    expect(logs).toHaveLength(4);
    expect(logs[0].stepName).toBe('Email Ingestion & Validation');
    expect(logs[1].stepName).toBe('LLM Classification & Sentiment Extraction');
    expect(logs[2].stepName).toBe('Department Routing & Priority Assignment');
    expect(logs[3].stepName).toBe('Contextual Draft Generation');

    expect(logs[0].elapsedMs).toBe(0);
    expect(logs[3].elapsedMs).toBe(1500);
    expect(logs.every((log) => log.status === 'completed')).toBe(true);
  });
});

describe('api utility', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('handles successful classification response', async () => {
    const mockResult: ClassificationResult = {
      intent: 'Refund Request',
      confidenceScore: 95,
      priority: 'high',
      sentiment: 'frustrated',
      department: 'Customer Support',
      tags: ['refund', 'damaged'],
      suggestedReply: 'We are sorry about the broken product...',
      reasoning: 'Customer explicitly requested a refund due to damaged item.',
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        success: true,
        data: mockResult,
        processingTimeMs: 1200,
      }),
    } as Response);

    const response = await classifyEmail({
      emailContent: 'I need a refund for broken item',
      emailSubject: 'Refund request',
      emailFrom: 'sarah@example.com',
    });

    expect(response.success).toBe(true);
    if (response.success) {
      expect(response.data.intent).toBe('Refund Request');
      expect(response.data.confidenceScore).toBe(95);
    }
  });

  it('handles HTTP 429 rate limit error response', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 429,
      json: async () => ({
        success: false,
        error: 'Rate limit exceeded. Maximum 20 requests per hour.',
        retryAfter: 3600,
      }),
    } as Response);

    const response = await classifyEmail({
      emailContent: 'Test email content',
    });

    expect(response.success).toBe(false);
    if (!response.success) {
      expect(response.error).toContain('Rate limit');
      expect(response.retryAfter).toBe(3600);
    }
  });

  it('handles network or server error gracefully', async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error('Network error'));

    const response = await classifyEmail({
      emailContent: 'Test content',
    });

    expect(response.success).toBe(false);
    if (!response.success) {
      expect(response.error).toContain('Failed to process AI automation request');
    }
  });
});
