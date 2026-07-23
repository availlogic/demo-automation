import React from 'react';
import { Sparkles, Zap, ShieldCheck } from 'lucide-react';

const IntroBanner: React.FC = () => {
  return (
    <section className="bg-gradient-to-b from-blue-50/50 to-slate-50 border-b border-slate-200 py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto text-center md:text-left md:flex md:items-center md:justify-between gap-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Live Interactive Demonstration</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            AI Email Classification & Automation Routing Simulator
          </h1>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Experience real-time AI email triage. Test pre-loaded customer scenarios or submit your own custom inquiries to watch LLM intent extraction, sentiment analysis, department routing, and empathetic draft generation in under 2 seconds.
          </p>
        </div>

        <div className="mt-6 md:mt-0 flex flex-wrap md:flex-col gap-3 justify-center text-xs text-slate-600 font-medium border-t md:border-t-0 md:border-l border-slate-200 pt-4 md:pt-0 md:pl-6">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            <span>Sub-2.0s Live LLM Processing</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Zero Email Data Storage</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroBanner;
