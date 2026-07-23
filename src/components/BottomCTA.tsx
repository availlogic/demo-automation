import React from 'react';
import { ArrowRight, Calendar, ExternalLink, Sparkles } from 'lucide-react';

const BottomCTA: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white py-12 px-4 md:px-8 border-t border-slate-800">
      <div className="max-w-5xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold border border-blue-500/30">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Transform Your Operational Workflows</span>
        </div>

        <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">
          Ready to Automate Your Business Customer Service?
        </h2>

        <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          See how AvailLogic designs, builds, and deploys custom AI email classification, CRM routing pipelines, and automated response engines for SMEs.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <a
            href="https://availlogic.com/contact"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 active:scale-[0.99] text-white text-sm font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all"
            id="cta-book-consultation"
          >
            <Calendar className="w-4 h-4" />
            <span>Book a Free Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="https://availlogic.com/services/business-automation"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 active:scale-[0.99] text-white text-sm font-semibold px-6 py-3.5 rounded-xl border border-white/20 transition-all"
            id="cta-learn-more"
          >
            <span>Learn More</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <p className="text-xs text-slate-400 pt-4">
          AvailLogic Practice Line · No software installation required · Sub-2-second edge processing
        </p>
      </div>
    </section>
  );
};

export default BottomCTA;
