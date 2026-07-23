import React from 'react';
import { User, Mail, FileText, AlertCircle } from 'lucide-react';

interface CustomEmailFormProps {
  sender: string;
  subject: string;
  body: string;
  onChange: (field: 'sender' | 'subject' | 'body', value: string) => void;
}

const MAX_BODY_CHARS = 2000;
const MAX_SUBJECT_CHARS = 200;
const MAX_SENDER_CHARS = 100;

const CustomEmailForm: React.FC<CustomEmailFormProps> = ({
  sender,
  subject,
  body,
  onChange,
}) => {
  const bodyCharCount = body.length;
  const isOverLimit = bodyCharCount > MAX_BODY_CHARS;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label htmlFor="custom-sender" className="block text-xs font-semibold text-slate-700 mb-1">
            Sender Name / Email (Optional)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-400">
              <User className="w-4 h-4" />
            </div>
            <input
              id="custom-sender"
              type="text"
              maxLength={MAX_SENDER_CHARS}
              value={sender}
              onChange={(e) => onChange('sender', e.target.value)}
              placeholder="e.g. Alex Morgan <alex@example.com>"
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-slate-800"
            />
          </div>
        </div>

        <div>
          <label htmlFor="custom-subject" className="block text-xs font-semibold text-slate-700 mb-1">
            Email Subject Line (Optional)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-400">
              <Mail className="w-4 h-4" />
            </div>
            <input
              id="custom-subject"
              type="text"
              maxLength={MAX_SUBJECT_CHARS}
              value={subject}
              onChange={(e) => onChange('subject', e.target.value)}
              placeholder="e.g. Urgent inquiry regarding invoice #4092"
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-slate-800"
            />
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1">
          <label htmlFor="custom-body" className="block text-xs font-semibold text-slate-700 flex items-center gap-1">
            <FileText className="w-3.5 h-3.5 text-blue-600" />
            <span>Customer Email Body *</span>
          </label>
          <span
            className={`text-[11px] font-mono font-medium ${
              isOverLimit ? 'text-red-600 font-bold' : 'text-slate-500'
            }`}
          >
            {bodyCharCount} / {MAX_BODY_CHARS} chars
          </span>
        </div>

        <textarea
          id="custom-body"
          rows={7}
          maxLength={MAX_BODY_CHARS}
          value={body}
          onChange={(e) => onChange('body', e.target.value)}
          placeholder="Enter customer email body text... (e.g. Paste a real customer inquiry in English, German, French, etc.)"
          className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-slate-800 font-sans leading-relaxed resize-none"
        />

        {isOverLimit && (
          <div className="flex items-center gap-1.5 text-xs text-red-600 mt-1">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Body exceeds maximum length of {MAX_BODY_CHARS} characters.</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomEmailForm;
