import { ApiClassifyRequest, ApiClassifyResponse } from '../types';

export async function classifyEmail(payload: ApiClassifyRequest): Promise<ApiClassifyResponse> {
  try {
    const response = await fetch('/api/classify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      if (response.status === 429) {
        return {
          success: false,
          error: data.error || 'Rate limit exceeded. Maximum 20 requests per hour.',
          retryAfter: data.retryAfter || 3600,
        };
      }
      return {
        success: false,
        error: data.error || `Server error (HTTP ${response.status})`,
      };
    }

    return data as ApiClassifyResponse;
  } catch (err: any) {
    return {
      success: false,
      error: `Failed to process AI automation request: ${err?.message || 'Network error'}`,
    };
  }
}
