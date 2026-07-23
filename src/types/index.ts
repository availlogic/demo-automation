export type IntentType =
  | 'Product Inquiry'
  | 'Refund Request'
  | 'Complaint'
  | 'Order Status'
  | 'Technical Support'
  | 'Partnership Inquiry'
  | 'General Feedback'
  | 'Appointment Request';

export type PriorityLevel = 'low' | 'medium' | 'high' | 'urgent';

export type SentimentState = 'positive' | 'neutral' | 'frustrated' | 'angry';

export type DepartmentType =
  | 'Sales'
  | 'Customer Support'
  | 'Technical Team'
  | 'Management'
  | 'Partnerships';

export interface EmailScenario {
  id: string;
  title: string;
  sender: string;
  senderEmail: string;
  subject: string;
  body: string;
  timestamp: string;
  expectedPriority: PriorityLevel;
}

export interface ClassificationResult {
  intent: IntentType;
  confidenceScore: number;
  priority: PriorityLevel;
  sentiment: SentimentState;
  department: DepartmentType;
  tags: string[];
  suggestedReply: string;
  reasoning: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  elapsedMs: number;
  stepName: string;
  details: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
}

export interface ApiClassifyRequest {
  emailContent: string;
  emailSubject?: string;
  emailFrom?: string;
}

export interface ApiClassifySuccessResponse {
  success: true;
  data: ClassificationResult;
  processingTimeMs: number;
}

export interface ApiClassifyErrorResponse {
  success: false;
  error: string;
  retryAfter?: number;
}

export type ApiClassifyResponse = ApiClassifySuccessResponse | ApiClassifyErrorResponse;

export type ExecutionStatus = 'idle' | 'loading' | 'success' | 'error';
