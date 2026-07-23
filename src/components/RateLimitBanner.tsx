import React from 'react';
import { ArrowRight, ShieldAlert } from 'lucide-react';

interface RateLimitBannerProps {
  retryAfter?: number;
}

const RateLimitBanner: React.FC<RateLimitBannerProps> = () => {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-sm my-4">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700 shrink-0">
          <ShieldAlert className="w-5 h-5" />
        </div>

        <div className="space-y-2 flex-1">
          <h4 className="text-sm font-bold text-amber-900">
            Demo Rate Limit Reached (20 requests / hour)
          </h4>
          <p className="text-xs text-amber-800 leading-relaxed">
            To ensure fair usage across prospective enterprise clients, this live simulator limits individual IP addresses to 20 AI classification runs per hour.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="https://availlogic.com/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all shadow-sm"
              id="rate-limit-cta"
            >
              <span>Book Un-capped Enterprise Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <span className="text-[11px] text-amber-700 font-medium">
              Or wait 1 hour for limit reset.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RateLimitBanner;
